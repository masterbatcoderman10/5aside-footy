# 5Aside Footy - Product Requirements Document (PRD)

## 1. Overview

### 1.1 Product Name
5Aside Footy

### 1.2 Problem Statement
A group of friends playing weekly football matches currently tracks stats manually via Excel and Google Sheets. This approach has several pain points:

- Manual tracking becomes tedious and is often forgotten due to busy schedules
- The burden of recording falls on a single person who must remember multiple stats
- Voting for match awards involves individual asking, creating peer pressure
- No engaging interface to view progress, streaks, or leaderboards
- Attendance tracking is fragmented across separate spreadsheets

### 1.3 Solution
A mobile-first web application that enables the group to collaboratively record match stats, vote anonymously for awards, track individual progress over time, and engage with gamification elements like streaks and leaderboards.

### 1.4 Target Users
A closed group of approximately 10 friends who play football weekly. The application is not intended for public distribution.

### 1.5 Success Criteria
- Consistent weekly usage by the group
- Admins can easily record match data within minutes of finishing a match
- Players engage with voting and view their progress
- Reduced reliance on manual spreadsheets

---

## 2. User Roles

### Super Admin
The primary owner of the application. Can manage admin roles, start/end seasons, configure system settings (venues, roster), and has all admin permissions.

### Admin
Trusted users who can record matches, log stats, review contested stats, generate shareable links, and view all data including hidden vote records. Season ending requires confirmation from multiple admins.

### Player
Regular users who sign up via phone OTP, claim their player profile, view personal stats and progress, rate other players, vote for match awards, and contest their own stats if needed.

---

## 3. Core Features

### 3.1 Match Recording
Admins can quickly log a completed match through a guided flow. The app prompts with "Did you finish a match?" and walks through selecting the date (today or custom), time, venue, match format (5/6/7-a-side), intensity level, and opposition level. This flows directly into attendance and stat logging.

### 3.2 Attendance Tracking
During match recording, admins mark which players from the roster attended. Attendance history is tracked per player, enabling insights into participation over time.

### 3.3 Stats Logging
Admins log basic stats for each attending player: goals scored, assists, and positions played (combinations of Left/Right/Center and Forward/Mid/Defense/Goalie). Players can play multiple positions per match. Players may contest their own stats, which admins review and resolve.

### 3.4 Player Ratings
After a match is recorded, attending players rate each other (but not themselves) across categories: Passing, Dribbling, Impact, Shooting, and an Overall rating - each out of 5. These ratings feed into individual progress tracking.

### 3.5 Voting
Attending players vote anonymously for Man of the Match (MOTM) and Goal of the Match (GOTM). Results are visible to all, but individual votes remain hidden from players. Admins can access vote records for data integrity. Detailed voting logic to be defined in a separate document.

### 3.6 Shareable Match Links
Admins generate a shareable link for each recorded match. When players open the link (e.g., from a WhatsApp message), the app identifies them and surfaces pending actions like voting and rating.

### 3.7 Player Progress
Each player has a personal progress page showing trends over time: goals, assists, ratings by category, positions played, and attendance record. This helps players see how they're growing or changing across matches.

### 3.8 Leaderboards & Streaks
The app displays leaderboards for top scorers, top playmakers (assists), and MOTM counts. Streaks (e.g., consecutive matches with a goal, attendance streaks) add a fun competitive element. Leaderboards are filterable by season.

### 3.9 Season Management
The super admin can start a new season. Ending a season requires confirmation from the super admin and at least one other admin. Only one season is active at a time. When a season ends, a summary is generated showing Top Scorer, Top Playmaker, and Player of the Season (based on MOTM count and average ratings - formula TBD).

### 3.10 Notifications
In-app notifications alert players when a match is recorded and voting/rating is open, and when contested stats are reviewed. Admins are notified of stat contestations. Unread notifications are indicated in the UI.

### 3.11 Data Export
Admins can export match data, player stats, and season summaries as CSV for backup or external analysis.

### 3.12 Roster & Venue Management
Admins manage the player roster - adding new players, editing details, and archiving inactive players while retaining historical data. Super admin configures venues (initially 2) which are selectable during match recording.

---

## 4. Platform & Experience

- **Mobile-first**: The primary experience is optimised for mobile browsers, as most users will access via phones
- **Web-friendly admin views**: Stat tables, grids, and admin dashboards are also optimised for desktop viewing
- **Authentication**: Phone number OTP signup, with players claiming their profile from the existing roster
- **Access model**: Closed group only - players must be added to the roster before they can sign up and claim a profile

---

## 5. Out of Scope (MVP)

- Push notifications
- Offline functionality
- Public registration or multi-group support
- Advanced analytics (e.g., performance correlation with venue)
- Team formation or lineup visualisation

---

## 6. Open Questions

1. What is the exact formula for Player of the Season?
2. How should Goal of the Match be identified in voting?
3. Should there be a voting deadline after match recording?
4. Should player ratings be mandatory or optional?

---

## 7. Related Documents

- Software Requirements Specification (SRS) - *to be created*
- Voting Logic Document - *to be created*
- Technical Architecture Document - *to be created*
- Design Specification - *to be created*

---

*Document Version: 0.1 (Draft)*  
*Last Updated: January 2026*
