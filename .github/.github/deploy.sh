#!/usr/bin/env bash
# نشر موقع روافد على Cloudflare Pages من المستودع.
#
# الاستخدام:
#   bash deploy.sh                 نشر فعلي
#   bash deploy.sh --dry-run       تجهيز وفحص من غير أي نشر
#   bash deploy.sh --allow-dirty   نشر مع تعديلات مش متكومتة (مش مفضل)
#
# محتاج: CLOUDFLARE_API_TOKEN بصلاحية Cloudflare Pages: Edit
#        (لو مش موجود، السكربت يدور عليه في خزنة سامي المحلية)
set -euo pipefail

PROJECT="rawafed-dio"
BRANCH="main"
LIVE="https://rawafed-dio.pages.dev"
INDEX_TEXT="روافد"

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DRY_RUN=0
ALLOW_DIRTY=0

for arg in "$@"; do
  case "$arg" in
    --dry-run)     DRY_RUN=1 ;;
    --allow-dirty) ALLOW_DIRTY=1 ;;
    -h|--help)     sed -n '2,11p' "${BASH_SOURCE[0]}"; exit 0 ;;
    *) echo "خيار مش معروف: $arg" >&2; exit 2 ;;
  esac
done

STAGE="$(mktemp -d)"
LOG="$(mktemp)"
cleanup() { rm -rf "$STAGE" "$LOG"; }
trap cleanup EXIT

echo "== روافد: تجهيز النشر =="
echo "  المستودع: $ROOT"
echo "  المشروع:  $PROJECT   الفرع: $BRANCH"

# ---------- 1) التحقق من حالة المستودع ----------
COMMIT_SHA=""
COMMIT_MSG=""
if git -C "$ROOT" rev-parse --git-dir >/dev/null 2>&1; then
  DIRTY="$(git -C "$ROOT" status --porcelain | wc -l | tr -d ' ')"
  if [ "$DIRTY" -gt 0 ]; then
    echo
    echo "!! فيه تعديلات مش متكومتة:"
    git -C "$ROOT" status --short | sed 's/^/   /'
    if [ "$ALLOW_DIRTY" -eq 0 ]; then
      echo "   كومت الأول (أو استخدم --allow-dirty لو متأكد). مفيش نشر." >&2
      exit 1
    fi
    echo "   --allow-dirty: هنشر برضه."
  fi
  COMMIT_SHA="$(git -C "$ROOT" rev-parse HEAD 2>/dev/null || true)"
  COMMIT_MSG="$(git -C "$ROOT" log -1 --pretty=%s 2>/dev/null || true)"
fi

# ---------- 2) تجهيز مجلد النشر (من غير الملفات الإدارية) ----------
while IFS= read -r -d '' f; do
  rel="${f#./}"
  mkdir -p "$STAGE/$(dirname "$rel")"
  cp -p "$f" "$STAGE/$rel"
done < <(cd "$ROOT" && find . -type f \
  -not -path './.git/*' \
  -not -path './.github/*' \
  -not -name '*.md' \
  -not -name 'deploy.sh' \
  -not -name '_mirror-manifest.json' \
  -not -name '.gitignore' \
  -not -name '.gitattributes' \
  -print0)

COUNT="$(find "$STAGE" -type f | wc -l | tr -d ' ')"

echo
echo "== الملفات الإدارية المستثناة (مش هتتنشر) =="
for f in README.md SITE.md deploy.sh _mirror-manifest.json .gitignore .gitattributes; do
  [ -e "$ROOT/$f" ] && echo "  - $f"
done
[ -d "$ROOT/.github" ] && echo "  - .github/ (كل اللي جوّه)"
OTHER_MD="$(cd "$ROOT" && find . -name '*.md' -not -path './.git/*' -not -name 'README.md' -not -name 'SITE.md' | sed 's|^\./||' || true)"
if [ -n "$OTHER_MD" ]; then
  echo "$OTHER_MD" | sed 's/^/  - /'
fi

# ---------- 3) فحص قبل النشر ----------
echo
echo "== فحص مجلد النشر =="
for f in README.md SITE.md deploy.sh _mirror-manifest.json; do
  if [ -e "$STAGE/$f" ]; then echo "  ✘ $f لسه في مجلد النشر" >&2; exit 1; fi
done
if [ -d "$STAGE/.github" ]; then echo "  ✘ .github لسه موجود" >&2; exit 1; fi
if find "$STAGE" -name '*.md' | grep -q .; then echo "  ✘ فيه ملفات .md في مجلد النشر" >&2; exit 1; fi
[ -f "$STAGE/index.html" ] || { echo "  ✘ مفيش index.html" >&2; exit 1; }
[ "$COUNT" -ge 40 ] || { echo "  ✘ عدد الملفات $COUNT قليل بشكل مش طبيعي" >&2; exit 1; }
echo "  ✔ مفيش ملف إداري في مجلد النشر"
echo "  ✔ index.html موجود"
echo "  ✔ عدد الملفات: $COUNT"

if [ "$DRY_RUN" -eq 1 ]; then
  echo
  echo "== محتوى مجلد النشر ($COUNT ملف) =="
  (cd "$STAGE" && find . -type f | sed 's|^\./||' | sort | sed 's/^/  /')
  echo
  echo "dry-run: مفيش نشر. الأمر اللي كان هيتنفذ:"
  echo "  npx --yes wrangler pages deploy <مجلد مؤقت> --project-name $PROJECT --branch $BRANCH"
  exit 0
fi

# ---------- 4) التوكن ----------
if [ -z "${CLOUDFLARE_API_TOKEN:-}" ]; then
  for f in "$HOME"/.vault/cloudflare-api-token-pages-deploy*/password; do
    if [ -f "$f" ]; then
      CLOUDFLARE_API_TOKEN="$(cat "$f")"
      export CLOUDFLARE_API_TOKEN
      echo "  (التوكن اتقرا من الخزنة المحلية)"
      break
    fi
  done
fi
if [ -z "${CLOUDFLARE_API_TOKEN:-}" ]; then
  echo "✘ محتاج CLOUDFLARE_API_TOKEN بصلاحية Pages: Edit. موجود في خزنة سامي." >&2
  exit 1
fi

# ---------- 5) النشر ----------
echo
echo "== بننشر =="
ARGS=(--project-name "$PROJECT" --branch "$BRANCH" --commit-dirty=true)
if [ -n "$COMMIT_SHA" ]; then
  ARGS+=(--commit-hash "$COMMIT_SHA")
fi
if [ -n "$COMMIT_MSG" ]; then
  ARGS+=(--commit-message "$COMMIT_MSG")
fi
npx --yes wrangler pages deploy "$STAGE" "${ARGS[@]}" 2>&1 | tee "$LOG"

DEP_URL="$(grep -oE "https://[a-z0-9]+\.${PROJECT//./\\.}\.pages\.dev" "$LOG" | tail -1 || true)"

# ---------- 6) التحقق بعد النشر ----------
echo
echo "== التحقق بعد النشر =="
FAIL=0
BODY="$(mktemp)"
CODE="$(curl -sS -m 30 -o "$BODY" -w '%{http_code}' "$LIVE/?v=$(date +%s)")"
if [ "$CODE" = "200" ] && grep -q "$INDEX_TEXT" "$BODY"; then
  echo "  ✔ الرئيسية: 200 وفيها «$INDEX_TEXT»"
else
  echo "  ✘ الرئيسية: كود $CODE أو المحتوى مش متوقع"; FAIL=1
fi
rm -f "$BODY"

for p in README.md SITE.md _mirror-manifest.json deploy.sh .github/workflows/import-live.yml; do
  C="$(curl -sS -m 20 -o /dev/null -w '%{http_code}' "$LIVE/$p")"
  if [ "$C" = "404" ]; then
    echo "  ✔ /$p = 404"
  else
    echo "  ✘ /$p = $C (المفروض 404)"; FAIL=1
  fi
done

OK=0; BAD=0; BADLIST=""
while IFS= read -r rel; do
  C="$(curl -sSL -m 30 -o /dev/null -w '%{http_code}' "$LIVE/$rel")"
  if [ "$C" = "200" ]; then OK=$((OK+1)); else BAD=$((BAD+1)); BADLIST="$BADLIST $rel($C)"; fi
done < <(cd "$STAGE" && find . -type f | sed 's|^\./||' | sort)
echo "  الملفات اللي بترد 200: $OK من $COUNT"
if [ "$BAD" -gt 0 ]; then
  echo "  ✘ ملفات مش راجعة 200:$BADLIST"; FAIL=1
fi

# ---------- 7) الملخص ----------
echo
echo "== الملخص =="
echo "  المشروع: $PROJECT | الفرع: $BRANCH"
echo "  الملفات المنشورة: $COUNT"
[ -n "$COMMIT_SHA" ] && echo "  الكوميت: ${COMMIT_SHA:0:7} $COMMIT_MSG"
echo "  اللينك الحيّ: $LIVE"
[ -n "$DEP_URL" ] && echo "  لينك النشرة: $DEP_URL"
echo "  الملفات الإدارية: مستثناة ومش متاحة على الموقع"
if [ "$FAIL" -ne 0 ]; then
  echo "  النتيجة: فيه مشاكل فوق، راجعها" >&2
  exit 1
fi
echo "  النتيجة: كله تمام ✔"
