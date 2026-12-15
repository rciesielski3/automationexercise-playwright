#!/bin/sh

message_file="$1"

if [ ! -f "$message_file" ]; then
  echo "commit-message policy: message file not found: $message_file" >&2
  exit 1
fi

if grep -Eiq '^[[:space:]]*(co-authored-by|coauthored-by)[[:space:]]*:' "$message_file"; then
  echo "commit-message policy: co-author trailers are not allowed" >&2
  exit 1
fi

if grep -Eiq '^[[:space:]]*(co-?authored|co-?written|co-?created|generated|written|authored|created|assisted|collaborated)[[:space:]].*(ai|copilot|claude|chatgpt|openai)' "$message_file"; then
  echo "commit-message policy: AI attribution is not allowed" >&2
  exit 1
fi
