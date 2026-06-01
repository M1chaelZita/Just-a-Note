#!/bin/bash

set -e

API_URL="${API_URL:-http://localhost:8080/api}"
EMAIL="${SEED_EMAIL:-demo@notes.local}"
PASSWORD="${SEED_PASSWORD:-password123}"

echo "Seeding test data into: $API_URL"
echo "User: $EMAIL"

echo "Registering demo user if needed..."

curl -s -X POST "$API_URL/auth/register" \
  -H "Content-Type: application/json" \
  -d "{
    \"email\": \"$EMAIL\",
    \"password\": \"$PASSWORD\"
  }" > /dev/null || true

echo "Logging in..."

LOGIN_RESPONSE=$(curl -s -X POST "$API_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d "{
    \"email\": \"$EMAIL\",
    \"password\": \"$PASSWORD\"
  }")

TOKEN=$(python3 -c "import json,sys; print(json.load(sys.stdin).get('token', ''))" <<< "$LOGIN_RESPONSE")

if [ -z "$TOKEN" ]; then
  echo "Failed to get JWT token."
  echo "Response:"
  echo "$LOGIN_RESPONSE"
  exit 1
fi

echo "Creating demo notes..."

create_note() {
  local title="$1"
  local content="$2"

  curl -s -X POST "$API_URL/notes" \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer $TOKEN" \
    -d "{
      \"title\": \"$title\",
      \"content\": \"$content\"
    }" > /dev/null
}

create_note "Morning routine" "Wake up, drink water, make coffee, check calendar, and plan the most important tasks for the day."

create_note "Groceries" "Bread, butter, cheese, tomatoes, pasta, chicken, rice, bananas, yogurt, coffee, and sparkling water."

create_note "Workout plan" "Monday: chest and triceps. Wednesday: back and biceps. Friday: legs and shoulders. Weekend: light cardio."

create_note "Books to read" "Atomic Habits, The Psychology of Money, Deep Work, Meditations, and The Alchemist."

create_note "Gift ideas" "Nice coffee beans, a simple leather wallet, wireless charger, cinema tickets, or a small indoor plant."

create_note "Weekend plan" "Go for brunch, take a walk through the park, clean the apartment, cook dinner, and watch a movie."

create_note "Travel packing list" "Phone charger, headphones, wallet, ID, toothbrush, hoodie, water bottle, sunglasses, and a book."

create_note "Restaurants to try" "Italian place near the river, ramen spot downtown, burger place near the station, and the small café on the corner."

create_note "Birthday reminder" "Buy a gift, write a card, reserve a table, and check if everyone confirmed the time."

create_note "Apartment cleaning" "Vacuum floors, clean bathroom, change bedsheets, take out trash, wipe kitchen counter, and water plants."

create_note "Movie watchlist" "Interstellar, The Grand Budapest Hotel, Dune, The Social Network, Whiplash, and Shutter Island."

create_note "Meal prep" "Cook rice, chicken, vegetables, and boiled eggs. Prepare boxes for Monday, Tuesday, and Wednesday."

create_note "Things to buy" "New notebook, black pens, laundry detergent, phone cable, socks, and a small desk lamp."

create_note "Personal goals" "Sleep better, exercise consistently, spend less time scrolling, read more, and keep the room organized."

create_note "Coffee notes" "Try lighter roasted beans, grind slightly finer, use filtered water, and compare espresso with moka pot."

create_note "Long journal note" "Today was a calm day. I finished several small tasks, cleaned my desk, went for a short walk, and made a simple dinner. I want to keep this kind of routine because it makes the whole week feel more organized and less stressful."

echo "Done. Demo data created."
echo "Login with:"
echo "Email: $EMAIL"
echo "Password: $PASSWORD"