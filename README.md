# NWCAA Lacrosse

A commissioner-style college lacrosse dynasty for the **NWCAA**, the National
Women's Collegiate Athletic Association. It's 2030: women's athletic
departments have formed their own association, for fair resources and
treatment. This dynasty covers the **36 founding schools with lacrosse** in the
NWCAA's conferences, through the **NWCAA National Tournament** and its
Final Four.

It's built on the owner's AAU Lacrosse engine and works the same way, with
one league (every NWCAA sport is women's; the men's side is gone). NWCAA
Dynasty (the hub at `../nwcaa-dynasty/`) reads this dynasty's save from the
browser for the all-sports calendar, record book and All-Sports Cup.

Open `index.html` through any static web server (GitHub Pages works: Settings
→ Pages → Deploy from a branch → `main`, `/ (root)`). The dynasty saves in the
browser; **Settings → Download backup** keeps a copy or moves it to another
device.

## The founding league

| Conference | Schools |
|---|---|
| Pac-10 | Arizona State, California, Oregon, Stanford, USC |
| SEC | Florida |
| Big Ten | Michigan, Northwestern, Notre Dame, Ohio State, Penn State |
| ACC | Clemson, Duke, Florida State, Louisville, Maryland, North Carolina, Virginia |
| Big East | Boston College, Cincinnati, Marquette, UConn, Villanova |
| Northeast Conference | Colgate, Delaware, Delaware State, Harvard, Long Island, Princeton, Wagner |
| Conference-USA | Denver, James Madison, Liberty, Minnesota Duluth, Old Dominion |
| WAC | San Diego State |

Big 12 has no lacrosse teams.

Changes made on NWCAA Dynasty's **Membership** page (schools moved, added or
taken out, new conferences, colors) carry into a new dynasty here, and into
one whose first season hasn't started yet. After that, realign on the hub's
Realignment page and apply it on this app's Offseason page.

Ratings are ATT, MID and DEF (OVR = 40/30/30). The 17 schools that were in AAU Lacrosse keep its women's ratings (the final 2026 USA Lacrosse Top 20, Northwestern 92); the other 19 are estimates of each program's usual level (Boston College 90, Denver 82, James Madison 80 … Delaware State 48). Florida State (45) and Minnesota Duluth (42) have no varsity women's lacrosse in real life, so they start as new programs. Ten coaching jobs and eight fields that couldn't be confirmed start open: set them on the Coaches page and each team page. The SEC (Florida) and the WAC (San Diego State) have one team each, so they get no automatic bid.

The rest works as in AAU Lacrosse (its women's side):

## Games

- **Four 15-minute quarters**, minute by minute: about 12 goals and 35 shots
  a team.
- **No ties:** a game tied after 60 minutes plays **sudden-victory
  overtime** (4-minute periods for men, 3 for women) until someone scores.
- Box scores show goals by quarter and overtime, shots and shots on goal.

## The season

- **13 weeks**, opening the first weekend of February and ending in late
  April.
- **Conference play fills the last weeks**, one game a week on Saturday
  (with a Wednesday game in some weeks). Conferences of 6 or fewer play
  everyone **home and away**; bigger ones (the Ivy, and the women's Coastal
  Atlantic) everyone once.
- **Non-conference games**, mostly Saturdays with some Tuesdays and
  Wednesdays, against nearby teams of a similar level, up to 16 games for
  men and 17 for women. At most two games a
  week, never on back-to-back days.

## The postseason

1. **Conference tournaments:** the top 4 of each conference with 4 or more
   teams, semifinals Friday and the final Sunday, for the automatic bid.
2. **NWCAA National Tournament**, every game at the higher seed's field:
   - **Women's: 16 teams** in four regions of four, first round Friday and
     quarterfinal Sunday.
   - **Men's: 8 teams**, the quarterfinals on campus.
3. **The Final Four:** women's at Martin Stadium, Evanston (Friday and
   Sunday); men's at Scott Stadium, Charlottesville (Saturday and Memorial
   Day Monday). Venues and the format are in Settings.

## Development

Plain ES modules, no build step. Before every commit:

```
python3 tools/stamp.py
sh tools/check.sh
node tests/logic.test.mjs
python3 tests/ui_test.py
```
