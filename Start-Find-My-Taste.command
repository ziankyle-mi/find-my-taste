#!/bin/zsh
cd -- "${0:A:h}" || exit 1
url=http://127.0.0.1:3000/

gallery_ready() {
  /usr/bin/curl --noproxy '*' -fs --max-time 1 "$url" |
    /usr/bin/grep -Fq '<title>Find My Taste'
}

if gallery_ready; then
  /usr/bin/open "$url"
  exit $?
fi

echo "Starting Find My Taste at $url"
echo "Keep this window open. Press Control-C to stop the server."
(
  for attempt in {1..120}; do
    kill -0 $$ 2>/dev/null || exit
    if gallery_ready; then
      /usr/bin/open "$url"
      exit
    fi
    sleep 0.25
  done
) &
exec .venv/bin/python -m uvicorn server:app --host 127.0.0.1 --port 3000
