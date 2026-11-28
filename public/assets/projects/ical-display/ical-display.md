# Overview
Shared Calendars is an app that allows you to share google calendar links with other people, and view them all in one place.

I built this for planning meetings between team members of my FYDP design team, and we realized we all had pretty busy schedules, so it would be hard to find time to work. Making a LettuceMeet was possible, but since we want to have ongoing meetings, it would have been cumbersome to put all of our calendars in here, and keep it up to date.

This app allows us to all keep iCal links in one place, and displays them, to allow for a combined, auto-updating view. The backend for this app is running a NodeJS app on my server in my basement, which allows for saved state. The app doesn't handle logging it, for that it outsources to GitHub, and allows a sign-in with GitHub option. Once a user is signed in, they can share any calendars they've made with other people via their GitHub usernames.

If this could be useful to you, try it out now at [owenmoogk.com/ical-display](https://owenmoogk.com/ical-display)!

![](main.png)

## Next Steps
The next steps for this is likely OAuth integration with Google calendar. For this to work currently, you have to make your iCal link public, so anyone can see your events. This might be fine if you only use the "free/busy" option, but generally it's bad to publicise this information. Using OAuth would give the app permission to read all of your calendar events, but it wouldn't be public to the internet.