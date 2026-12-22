# Phase 1: Planning notes

MVP scope: a league owner can run one season, from creating the league to final standings, on a live site.

## Pages

**Home (`/`)**
- List of all leagues
- Create league button
- Log in / sign up links

**League page**
- League name and game
- Description the owner can write and edit
- Counts: number of teams and players
- Teams (each links to its team page)
- Upcoming matches and past results
- Standings
- League owner only: edit league, add team, schedule match, record results

**Team page**
- Team name and owner
- Roster
- Past matches and upcoming matches
- Team owner or league owner only: add and remove players

**Schedule page**
- The league's upcoming and past matches, sorted by date

**Match page**
- Home team, away team, date and time
- Score once played
- League owner only: record result form if not yet played

**Forms**
- New / edit league: name, game, description
- Add / edit team: team name, owner (picked from a menu of users)
- Add player: gamertag
- Schedule match: home team, away team, date and time
- Record result: home score, away score
- Sign up: username, email, password
- Log in: username, password

## Routes

| Method | URL | What it does |
|---|---|---|
| GET | `/` | Home: list of all leagues |
| GET | `/sign-up` | Sign-up form |
| POST | `/sign-up` | Create the account |
| GET | `/log-in` | Log-in form |
| POST | `/log-in` | Log in |
| POST | `/log-out` | Log out |
| GET | `/leagues/new` | New league form |
| POST | `/leagues` | Save the new league |
| GET | `/leagues/:leagueId` | League page |
| GET | `/leagues/:leagueId/edit` | Edit league form |
| POST | `/leagues/:leagueId/edit` | Save league changes |
| GET | `/leagues/:leagueId/teams/new` | Add team form |
| POST | `/leagues/:leagueId/teams` | Save the new team |
| GET | `/teams/:teamId` | Team page |
| GET | `/teams/:teamId/edit` | Edit team form |
| POST | `/teams/:teamId/edit` | Save team changes |
| POST | `/teams/:teamId/delete` | Delete the team |
| POST | `/teams/:teamId/players` | Add a player |
| POST | `/players/:playerId/delete` | Remove a player |
| GET | `/leagues/:leagueId/schedule` | League schedule |
| GET | `/leagues/:leagueId/matches/new` | Schedule a match form |
| POST | `/leagues/:leagueId/matches` | Save the new match |
| GET | `/matches/:matchId` | Match page |
| POST | `/matches/:matchId/result` | Save the score |

## Tables

- users: id, username, email, password_hash
- leagues: id, name, game, description, owner_id -> users
- teams: id, league_id -> leagues, name, owner_id -> users
- players: id, team_id -> teams, gamertag
- matches: id, league_id -> leagues, home_team_id -> teams, away_team_id -> teams, scheduled_at, home_score, away_score, status

## Decisions

- A team that has matches can't be deleted. The foreign key blocks it; show a clear message.
- One user can own teams in different leagues.
- One user can't own two teams in the same league (enforce with a unique rule on league_id + owner_id in Phase 6).
- The league owner picks a team owner from a menu of all users.
- A team can't play itself.

## Later (not in v1)

- Applications to join a league, with custom questions, and a page to review requests
- Players as user accounts, added by searching users
- Tiers within a league
- Game profiles: platform and username per game
- User and league search
- Automatic schedule generation
- Replay processing for stats and results
