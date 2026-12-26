# Bookings, events and reminders

**The reader's question**, when booking: "Is it confirmed?" Before: "When, where, what do I bring?" On the way: "Which
door?" It is opened in the street with one hand.

## Decide first

- **When**: confirmation immediately; reminder with time to change (24 to 48 h); another the same day if there is
  travel or a cost for not attending.
- **What can they do**: go, change, cancel. The last two must be possible from here and before the limit.
- **Zone**: the place's for something in person; the reader's for something online. Always write it.

## Anatomy

1. **Hour and day**, large: "20:30, tomorrow".
2. Place with the address as a link to maps; door, floor, how to arrive.
3. What to bring, what to have ready, what happens if they are late.
4. Ticket, code or link, also as text.
5. Change or cancel, with the limit: "Free until Thursday 14 at 18:00".
6. Who to call, as a link.

Example: `templates/emails/event-reminder.html`, in Spanish.

## Details to imitate

- [Trip.com](https://mobbin.com/screens/5def65c6-c26b-4a3d-adee-083b6d448839) says that all hours are local to the
  hotel and gives the limit to cancel with its zone.
- [Peerspace](https://mobbin.com/screens/72d60ef4-c417-429c-a241-4bfddb4b69f7) puts change, cancel and receipt first,
  and names the zone.
- [IHG](https://mobbin.com/screens/b9e444a9-d9e1-4b7a-9be6-495509ce6b58) places the confirmation number under the
  heading.
- [Klarna](https://mobbin.com/screens/75955cd6-c10d-4b00-bfde-fe3b3d064ce5) warns that two emails will arrive and who
  sends each.
- [Air New Zealand](https://mobbin.com/screens/3f4a0309-3ff3-419d-8dae-f566a786ad0e) prepares for the day, with or
  without luggage.
- [Fresha](https://mobbin.com/screens/830644ed-86a7-42e4-b815-cb00abb372ec) puts day and hour in the subject and one
  action below. [Maze](https://mobbin.com/screens/f272f024-22d5-40f2-858e-d3f863a38de3) puts hour, zone and day in
  bold, but writes the zone as `America/New_York` and answers from a `no-reply`.
- To avoid: the side stripe on the card of
  [Time2book](https://mobbin.com/screens/9db418a8-b527-4c2f-9e24-57e482844c58).

## Calendar

`.ics` file with zone, address and link, same `UID` to update and cancel; or the calendar's own links. Schema.org
markup for Gmail and Apple is an extra ([12-inbox](../12-inbox-presence.md)).

## States

Changed (what was and what is, both visible); cancelled by you (first what happens with the money); waiting list;
place confirmed after waiting; several people; second date of a series.

## Copy

- Subject: "Tomorrow at 20:30: Umbral, row 7, seats 12 and 14". It is searched at the door.
- Not "Don't forget!".

## Frequent mistakes

- Reminder with a wrong time due to the season change, or sent after the event ([SavvyCal's
  workflow](https://mobbin.com/screens/eb8701f9-5248-45dd-9316-d4ec7f263c75)).
- QR as the only access, in an email that may not load images.
- Hour without zone in online events.
- White QR on dark: keep its white plate.

## How to know

Absences, changes in time, calls "where is it?".
