const fe=`---
keys:
  - automations/approvals
  - automations/runs
title: Approvals and the run log
chain: Automations, Approvals
tool: automations
views:
  - automations
ask: a group admin
reviewed: v3.91
sources:
  - src/modules/automations/screens/inbox.js
  - src/modules/automations/screens/runs.js
  - src/modules/automations/lib/engine.js
---
# Approvals and the run log

When an automation wants to email a client, or to set up a deal's Delivery folder in Drive, it stops and asks a person
first. The Approvals tab is where you answer. SyncOS never sends an email itself: approving opens it in your own Gmail,
ready to send, and you send it from there. The tab's name shows a count when something is waiting for you.

## The three lists

- **Pending for me**: the approvals you are named on.
- **All pending**: everyone else's. Anyone with the Automations view can decide these too, for example when the person
  asked is away.
- **Decided**: what has been approved, skipped or has expired. Approved emails not yet marked as sent stay at the top.

An email card shows the deal (click it to open the deal), the automation, who is asked, how long it has waited, the date
to answer by and any reminders sent. Below that are the **To**, **Subject** and **Body** of the email.

## Answering an approval

- **Approve and open in Gmail**: records your approval and opens the email in a new Gmail window. Check it and send it
  there.
- **Edit then open**: change the To, Subject or Body first, then **Approve and open in Gmail**. The card notes that it
  was edited.
- **Skip**: the email is not sent and the run stops. Add a note if it helps; the deal's history says who skipped it.
- **I sent it**: press it once you have sent the email from Gmail, so the record shows it went. If you closed the
  window, **Open in Gmail again** opens the draft once more.

If your approval cannot be recorded, a message says why and no Gmail window stays open.

## A Delivery folder approval

A Delivery folder card shows the **Folder** to be made, where it **Goes in**, the **Template** and, under **Moves**, the
tender folder that will move into it. A **Note** comes first when the deal is not linked to its tender folder and one
found by its name will be used. The built-in Delivery folder automations ask the deal owner and the job PM; either can
answer.

- **Approve**: nothing opens. SyncOS makes the folder and moves the tender folder; the run log shows the work.
- **Skip**: the folder is not made and the run stops. Add a note if it helps.

There is no edit and no **I sent it**. If the deal is reopened before anyone answers, the approval is withdrawn.

## When nobody answers

An approval waits three days by default; its automation can set a different wait. If nobody answers in time, the
automation either reminds the approver and keeps waiting (reminders stop after the third), or skips, so the step after
it does not run, as its builder says.

## Reading the run log

The Run log tab lists every run, newest first. Filter it by app with the chips, or pick one automation from
**Every automation**. Opened from a deal, it shows that deal's runs only; **Show every record** clears that.

Each run shows when it started, its state (Queued, Running, Waiting, Waiting for approval, Working in Drive, Done,
Failed or Cancelled), the automation, a link to the deal and the last thing it did. A run waiting for an approval has
**Open approval**. **Steps** opens the run's steps, one line each with its time and what happened; **Hide steps** closes
them.

A run that is queued, waiting, waiting for approval or working in Drive has **Cancel**. Confirm with **Cancel the run**
(or **Keep it**): it stops there and its approval expires. Drive work already done stays done.

## How a Budget Tracker or Chat run shows

A run started by the invoicing schedule has no deal: it shows the job number and month instead ("Job" then the number
and the month; a month change shows the branch and month, and a big import how many lines changed at once). A Chat step reads **Waits** with "Chat: sending to ..." for a minute or two while the message goes,
then **Would do** with "Sent a Chat message to ...", or the reason it was skipped or failed. See
[Chat messages from automations](?help=automations-chat).

## How a Drive run shows

- **Working in Drive**: the folders are being made or moved. If Google Drive is busy, SyncOS tries again by itself,
  waiting longer each time, before it gives up.
- **Waiting** with "Drive is switched off": a folder someone asked for waits until Drive is switched on.
- **Waiting** for another Drive run on the same deal to finish first.
- **Done**: the last line says what was made or moved. **Failed**: the reason, in words, and a notification goes to the
  deal owner and the people who hold Automations.

## Related

- [Automations](?help=automations)
- [An opportunity](?help=crm-deal)
- [Notifications](?help=shell-notify)
- [Chat messages from automations](?help=automations-chat)
`,be=`---
keys:
title: Chat messages from automations
chain: Automations, Chat messages
tool: automations
views:
  - automations
ask: Tom
reviewed: v3.60
sources:
  - src/modules/automations/screens/chat.js
  - src/modules/automations/screens/chat-fields.js
  - src/modules/automations/lib/chat.js
---
# Chat messages from automations

An automation can send a Google Chat message with the action **Send a Chat message**. The message comes from a Chat app
called **SyncOS**, never from a person's account, and goes to the people you pick, to a role such as Finance, or to an
approved Chat space such as Invoicing. It works on any automation: the Budget Tracker's triggers (a claim's status
changes, a month is closed) and the CRM's alike.

## Adding the SyncOS app once

SyncOS cannot start a direct chat with you by itself. To get direct messages, open Google Chat, choose **New chat**,
type **SyncOS** in the box, choose **SyncOS** under **Apps** and send **hi** (it is not listed under Find apps). It
answers with one line, and from then on SyncOS can reach you. Until you do, a message meant for you fails with "has not added the SyncOS app in Chat yet"; it shows in the
run history, and a message to a space still goes.

To use a space, add the SyncOS app to it in Google Chat (the space name, **Apps & integrations**, **Add apps**). The
space then appears on the Chat card waiting for approval.

## The Chat card

The **Chat messages** card on the Automations tab says in one line whether Chat is **Off**, **On hold** (Tom's message
hold), in **Test** (only the test list receives) or **Live**. Anyone with the Automations view can switch it **Off**;
only Tom can turn it to Test or Live, and staging can never go live.

- **Spaces**: those waiting for approval, those approved and those the app was removed from. Approving a space is a
  declaration of what everyone in it may see: tick **Invoicing** or **CRM**, and the branches. The sentence under the
  ticks says it in words. SyncOS cannot see who is in a space; who is in it is kept in Google Chat, so keep a space
  cleared for invoicing to the people who should see invoicing figures.
- **Direct messages**: each person who has said hi, linked to their SyncOS login. If Google reports an address that
  matches no login (the other domain), Tom links it to the right person once.
- **Today**: messages sent, waiting, skipped and failed. **Send me a test** sends a fixed test line to your own chat.

## Building the step

Add **Send a Chat message** with the **+** between blocks. Choose **To** from three tabs: **People** (every SyncOS
member; marked "reachable in Chat" once they have said hi, and "not in Chat yet" until then: a message to them fails
until they add the app), **Roles** (Finance means everyone with the Financials view; also everyone with the
Invoicing view, the branch's admins, the Automations holders, all admins) and **Spaces** (approved spaces only). Up to
ten recipients.

Write the **Message** once. **Insert field** adds a blank such as {job_name}, {month} or {claim_value}, filled in when
the message is sent; {link} adds a link that opens the job in SyncOS. A field this trigger does not have is underlined
and the save is refused. Chat's own formatting works: a word between stars is bold, between underscores italic, between tildes struck out.
Mentions are not allowed.

The **Preview** beside it shows the message exactly as it would arrive, over the latest matching change or an example,
then **Would go to**, **Would fail** and **Would be skipped**, each with the reason. **Not again within** stops a second
message about the same record to the same person within that many minutes.

## Why a message was skipped

- "Chat is switched off" or "on hold": nothing was sent, and nothing is sent later either.
- "they cannot see this in SyncOS": the person (or someone a role named) cannot open that job or deal in the app.
- "everyone it names who can see this is already covered by": a role whose people are all reached by an earlier
  recipient in the same step (a person or another role); each person gets one message.
- "the space is not cleared for": the space is not approved for that view or branch.
- "test mode: not sent to": Chat is in Test and they are not on the test list.
- "more than 20 Chat messages in 10 minutes": the flood guard; the automation stays on.

SyncOS does not read replies in Chat.

## Related

- [Automations](?help=automations)
- [The invoicing schedule](?help=tracker-invoicing)
- [Notifications](?help=shell-notify)
`,ke=`---
keys:
  - automations/list
  - automations/edit
title: Automations
chain: Automations
tool: automations
views:
  - automations
ask: a group admin
reviewed: v3.91
sources:
  - src/modules/automations/index.js
  - src/modules/automations/screens/list.js
  - src/modules/automations/screens/drive.js
  - src/modules/automations/screens/builder.js
  - src/modules/automations/screens/banner.js
  - src/modules/automations/lib/engine.js
  - src/modules/automations/screens/chat.js
---
# Automations

An automation does a routine job for you when something happens: a deal moves stage, a date passes, someone is
mentioned, a claim on the invoicing schedule becomes Ready to invoice. Each one starts with a trigger (When), then runs its blocks in order: conditions (If), branches (If / else),
delays (Wait), approvals (Approve) and actions (Do). Nothing reaches a client without a person: an approved email opens
in your own Gmail, ready for you to send. The Tasks action **Propose a project from a template** asks for a project;
the opportunity's Project card shows the proposal for a person to approve.

## The Drive automation card

At the top of the list (with All apps or CRM chosen), this card controls how SyncOS makes and moves deal folders in
Google Drive.

- **The switch**: on, SyncOS makes and moves the folders, one deal at a time. Off, nothing is made or moved. A folder a
  person asks for on a deal page waits, counted in the line "requests waiting for Drive to be switched on", and runs
  once the switch goes on. An automation that fires while Drive is off skips its folder step, so
  switching on never catches up on old deals. Switching on is refused until an admin's Drive setup check has passed.
- **The tender folder**: the stage at which a deal gets its tender folder. **Also when a deal skips past it** catches a
  deal that jumps from an earlier stage to a later one. A change saves at once, and the automation's name follows the
  stage. If that automation is on or has runs under way, the save is refused and **Cancel its runs and save** appears.
- **The worker's limits** (folded): how fast the Drive worker goes and how often it retries a failed try. Each box shows
  its allowed range; leave them alone unless asked.

### The Drive automations

The card lists them with their On or Off state; click a name to open it, and turn each on in the list when you are
ready.

- **Quote folder at** (the stage): makes the deal's tender folder from its template, or links the one already made.
- **Delivery folder when Won**: for a won deal with its job number, the deal owner or the job PM approves, then SyncOS
  makes the Delivery project folder and moves the tender folder into it.
- **Delivery folder when the job number arrives**: the same, when the job number is typed after the win.
- **Lost: move the quote folder to Lost** moves a lost deal's folder into a Lost folder (where: see Drive folders);
  **Reopened: move the quote folder back** returns it when the deal is reopened.
- **Drive: quote folder on request** and **Drive: Delivery folder on request** are system ones behind the deal page's
  buttons, always on.

Which template and folder each deal uses is set by the folder rules: see [Drive folders](?help=crm-drive).

## The Chat messages card

Under the Drive card: whether Chat messages are Off, On hold, in Test or Live, and where SyncOS can post. See
[Chat messages from automations](?help=automations-chat).

## The Budget Tracker's triggers

An automation can start from a change to the invoicing schedule. Each has its own filters; leave one empty for "any".

- **Claim status changed**: a claim's status for a month changes, **From** one status **To** another (Any status, or
  one from the status list), in a **Branch**. A renamed status does not count as a change.
- **Claim value changed**: a claim's Forecast or Actual dollars change. A claim moved to another month shows as two
  changes.
- **Month closed or reopened** and **Job status changed**, each with their filters.
- **Many lines changed at once**: when one save or import changes more than twenty lines, SyncOS sends this ONE event
  instead of one for each line.

A change made by a load or the release chain (no person signed in) starts nothing. A change through Claude or the
assistant does, and says so. Conditions are not offered on a Budget Tracker automation yet: use the trigger's filters.

## The list

The chips filter by app, each with a count. Each row has:

- **The switch**: On or Off. Turning on a rule based on time says how many deals are already past it; those are picked
  up only when they next enter the stage.
- **The name**: opens the builder. The line under it says what starts it, how many steps follow and whether it asks
  for an approval.
- **Pills**: the app; **Drive** for a Drive automation; **later** when it uses an app that is coming later (those steps
  are skipped); **system** for a built-in one, which is always on and shows **View** instead of Edit.
- **Approvals waiting** opens the Approvals tab. **Last run** and the run count, which opens its run log.
- **Edit**, **Duplicate** (the copy starts off) and **Delete**, which cancels its queued and waiting runs; the run log
  keeps its history.

## View only

Once the Automations area is switched on (see [Permissions](?help=settings-permissions)), View on automations without
Edit opens this tool read-only: the list says "View only", there is no New, Duplicate or Delete, switches are locked, every row
offers **View**, the builder has no Save, and there is no Pause or Resume. Approvals that name you still work.

## Pausing everything

The line under the heading says the engine is running and checks every minute. **Pause** stops every automation until
someone presses **Resume** on the banner, which says who paused it and why. Events while paused are skipped, not run
later.

## Building an automation

**New** opens the builder: the name, the **App**, an **On** box, the **Blocks** and **List** switch, and a note.
**Blocks** shows the flow; press a **+** between blocks to add a trigger, a Logic block (Condition, Branch, Delay, Ask
for approval) or an app's action, and click a block to set it in **Block settings**. **List** shows the same steps as
numbered operations.

A client email, and making a Delivery folder, always need a person: an **Ask for approval** block goes in just before
it. Choose **Who approves** (the deal owner, the job PM, the owner and the PM, the branch editors or named people), how
many days to wait, and **Then**: remind them and keep waiting, or skip, so the next step does not run. The strip at the
top says **Ready** or lists what is missing, and **Save** waits until it is clear.

**Send a Chat message** is offered on every automation: see [Chat messages from automations](?help=automations-chat).

**Test run** shows, for one of your deals, what each block would do. Nothing is created, moved or sent. Changing the
trigger or steps of an automation that is on asks first: **Cancel the runs and save**, or **Keep editing**.

## Related

- [Approvals and the run log](?help=automations-approvals)
- [Chat messages from automations](?help=automations-chat)
- [Drive folders](?help=crm-drive)
- [An opportunity](?help=crm-deal)
`,ve=`---
keys:
  - crm/activities
  - crm/forecast
  - crm/reports
title: Activities, Forecast and Reports
chain: CRM, Activities
tool: crm
views:
  - crm
ask: a group admin
reviewed: v3.87
sources:
  - src/modules/crm/screens/activities.js
  - src/modules/crm/screens/forecast.js
  - src/modules/crm/screens/reports.js
---
# Activities, Forecast and Reports

Three pages that each answer one question: what do I need to do, what is likely to land and when, and how are we
winning and losing.

## Activities: what is on my plate

Your open activities grouped as **Overdue**, **Today**, **This week** and **Later**, then the open deals with
**No next activity** (each with **Schedule** to plan one). The owner select starts at Me and can show everyone or one
colleague; the type buttons narrow it to calls, meetings, emails, to dos, site visits or deadlines. Tick an activity to mark it
done, change its date to reschedule it, and click through to its deal. **+ Activity** schedules a new one. Your
notifications from automations sit at the top, with **Mark read** and **Mark all read**.

## Forecast: what is likely to land

Open deals as columns by expected close month, for the rest of this financial year or the next six months. An
**Overdue close** column comes first when any close date has passed, and **Later** holds everything after the range or
with no close date. Narrow it by branch, business unit or salesperson, and switch **By month** to **By month and stage**
for a stacked bar per month. Drag a card to another month, or use its **...** menu, to move its expected close date
(never to a day before today).

## Reports: winning and losing

The Win/loss report compares won with lost deals for your search and a closed period: the win rate by count and by
value, the average days to win and to lose, results by salesperson, branch and month, the lost reasons, and the biggest
wins and losses. A Status filter is set aside here, because the report always compares both. Click any row, or
**Open all in the List**, to see the deals behind it.

## Related

- [An opportunity](?help=crm-deal)
- [Pivot and Graph](?help=crm-pivot)
- [Notifications](?help=shell-notify)
`,Ae=`---
keys:
  - crm/contacts
  - crm/company
  - crm/contact
title: Companies and people
chain: CRM, Contacts
tool: crm
views:
  - crm
ask: a group admin
reviewed: v3.87
sources:
  - src/modules/crm/screens/contacts.js
  - src/modules/crm/screens/clients.js
  - src/modules/crm/screens/dialogs-records.js
---
# Companies and people

Contacts holds the companies you quote to and the people who work there. Switch between **Companies** and **People** at
the top, search by name, company, email, phone, tag or city, and show them as **Cards** or a **List**.

## Adding a company or a person

**New** adds a company (name, kind, phone, suburb, state) or a person (name, company, job title, email, mobile),
depending on the tab you are on. A company typed into a new deal's Customer box is created for you as well. **Edit** on
a company or person page changes the details, including a company's ABN, website, address and tags. An editor can also
type a company's Odoo partner number, which pairs it with the old Odoo record.

## A company's page

The row of tiles at the top counts the company's opportunities, won deals, activities and estimates; click one to open
them. **Jobs** lists the customer's Ascora jobs by status, latest first; it is refreshed when an editor opens the page,
so a view-only member may see "refreshed by an editor" until then. **Invoiced** needs the Financials view: it shows
what was invoiced ex GST over twelve months from Xero, or the tracker's claims when the Xero import has not run for
that client. The tabs list its **People**, **Sites and addresses**, **Opportunities** (including deals where it is one
of several tenderers) and **Notes**. **+ New opportunity** starts a deal with the company as customer.

## A person's page

The same pattern, for one person, with the tabs **Opportunities**, **Colleagues** and **Notes**. Jobs and Invoiced are
shown on the company page.

## History

Both pages end with **History**: notes, finished activities and every changed field, with who changed it, newest first.
**Log note**, **Log email**, **Log call** and **Activity** record what happened or plan what comes next.

## Linking a company to a deal

On the deal's page, the customer is the primary client and **Manage** under Clients adds more companies the job is
quoted to. The deal then shows on each company's page.

## Related

- [The CRM](?help=crm)
- [An opportunity](?help=crm-deal)
`,je=`---
keys:
  - crm/deal
title: An opportunity
chain: CRM, An opportunity
tool: crm
views:
  - crm
ask: a group admin
reviewed: v3.91
sources:
  - src/modules/crm/screens/deal.js
  - src/modules/crm/screens/clients.js
  - src/modules/crm/screens/dialogs.js
  - src/modules/crm/screens/dialogs-records.js
  - src/modules/crm/lib/feed.js
  - src/modules/crm/lib/drive.js
---
# An opportunity

An opportunity's page holds everything about one deal: what it is worth and how sure you are of it, who it is quoted
to, the estimates behind the price, what is planned next and everything that has happened so far. Open it by clicking a
card, a row or a calendar entry in any view.

## The top of the page

The head shows the title and the priority stars, with **Won** and **Lost** while the deal is open (**Reopen** or
**Restore** once it is closed), and a **...** menu: **Edit title**, **Duplicate**, **+ Activity** and, for an admin,
**Delete**. Under it, the job strip holds the job number: type the Ascora job number there and press Enter. Only an
admin can clear a job number once it is set. Beside it, the Odoo lead box keeps the old Odoo lead number, as a link. A
Switchboards deal may offer **Assign SOA number**. The journey strip below shows the stages; click one to move the deal.

## Won and Lost

**Won** asks for the won value, the client's acceptance reference, the Delivery PM, the kick-off date and the date won,
and shows the job number (type it on the deal first). With estimates linked it asks which revision the client
accepted, and when several clients were quoted it asks who awarded it: that client becomes primary and the others are
marked Lost. After **Mark won**, a green banner names the next step: ask Claude: /sc-job-won.

A deal won on or after 1 July 2026 that has no Ascora quote number, no Ascora job number and no job number says so
under its Won badge: "This won deal has no Ascora quote or job number yet.", with the link
**Link it on Links to check**, which opens [Links to check](?help=crm-links) at this deal to pick its Ascora quote. An
earlier won deal with none of the three shows only the link **Link to an Ascora quote or job**. Marking a won deal Won
without a job number is still allowed; it stays on Links to check until it is linked. A deal marked there as having no
Ascora quote shows instead the muted line **Marked as having no Ascora quote**, with **Undo** for people who can list
the deal on Links to check (not while viewing SyncOS as another person).

**Lost** asks for a reason (some need a note, and Lost to competitor asks who won it) and the date lost. A lost deal is
archived. Use Lost rather than Delete, so the deal still counts in the win/loss report; a deal loaded from Odoo, or a
won deal, cannot be deleted. **Reopen** or **Restore** puts the deal back in the stage it was in.

## The value

The Estimates panel decides the expected revenue. With estimates linked, choose **Max**, **Min** or **Avg** of the
included estimates, or **Manual**: a figure you type or a percentage of an estimate (it follows the estimate when it
changes). **+ Link estimates** finds estimates by name, client or job number. Each linked estimate has
**Include in value**, a revision select, a short description, **Unlink** and **Open the Estimator**. You need the
Estimating view to see an estimate's figures.

## The summary

Change the probability (always typed: stages set no default), the expected close date, the salesperson, the branch, the
business unit, the job type, the tags and the source here. The job type comes from the Budget Tracker's list for the
deal's branch (Switchboards uses ACT's); changing the branch clears a job type the new branch does not have. The summary
also shows the weighted value, the time in stage, the site, the customer and contacts. A stale deal shows a banner with
**Schedule an activity**.

The tag **Strategic bid** marks a tender that is a deliberate long shot against an incumbent, bid for the maintenance
that follows. Tag such a deal so the Conversion card on the Home can show the win rate with and without these bids;
anyone who can edit the deal can add or remove it, and each change is on the timeline.

## The Project card

A member with Tasks sees a **Project** card listing the Tasks projects made for this opportunity that they can see. With
none, it may show an automation's proposal to create the project from a named template: the opportunity's owner, its
project manager or a Tasks approver can **Approve** it (a preview first, then **Create the project**) or **Dismiss** it
with an optional note. With neither, on a Won opportunity, **Create a project** makes one from a template, again
previewed first. Tasks decides each step and says why when it refuses.

## Project dates

Under **Expected close**, the **Project dates** group holds four optional dates for the job itself:

- **Equipment delivery to site**: when the hardware must be on site.
- **Project start**, **Project duration (weeks)** and **Project completion**.

The duration and the completion are linked to the start. With a start and a duration, the completion fills in (the
start plus the weeks times 7 days; a half week counts as 4 days). Type a completion instead and the duration is worked
out from the start, to the nearest half week. Move the start and the completion moves with it. Durations are in whole
or half weeks, up to 520. A completion before the start is refused and the field goes back to what was saved.

Empty a field to clear it. Clearing the duration keeps the completion; clearing the completion with a start set clears
the duration too, since the two would otherwise fill each other straight back in. Without a start, the duration and the
completion are kept as typed; set a start later and the completion stays while the duration is worked out from the two
dates (with a duration already there, the start sets the completion instead). You can pick a date from the calendar or
type it; nothing is saved until the year is complete. These dates do not change Kick-off or Mark won.

## Clients and related deals

**Clients** lists every company the job is quoted to, with the contact, the quoted value and a status. **Manage** adds a
client, **Set primary** changes the primary customer and **Remove** takes one off. **Related opportunities** links
other deals on the same project, a follow-on or a duplicate: **+ Link**, then search.

## Activities, notes and the timeline

**Planned** lists the open activities: mark one **Done** and it moves to the timeline. **+ Activity** schedules a call,
email, meeting, site visit, to do or deadline. **+ Note** writes an internal note: type / for commands and @ to mention
a colleague. The **Timeline** shows every note, logged call or email, finished activity and change, newest first.

## Linked across tools and automations

**Linked across tools** shows the estimates, the Drive folder, and the Ascora quote and tracker job once the deal is
won. The Drive line and its buttons have their own page, [Drive folders](?help=crm-drive). When an automation needs your
approval for a follow-up email, the Automations panel shows it with **Approve and open in Gmail**, **Edit then open**
and **Skip**; see [Approvals](?help=automations-approvals).

## Phone

The page is one column, with Won, Lost and + Activity in a bar at the bottom.

## Related

- [Links to check](?help=crm-links)
- [Drive folders](?help=crm-drive)
- [Pipeline, List and Calendar](?help=crm-pipeline)
- [Companies and people](?help=crm-contacts)
- [The Estimator](?help=estimator)
`,Te=`---
keys:
title: Drive folders
chain: CRM, An opportunity, Drive folders
tool: crm
views:
  - crm
ask: a group admin
reviewed: v3.91
sources:
  - src/modules/crm/screens/deal.js
  - src/modules/crm/lib/drive.js
  - src/modules/crm/screens/drive-rules.js
---
# Drive folders

SyncOS makes a deal's Google Drive folders: a tender folder while you price the job, and at Won a Delivery folder with
the quote folder moved inside it. The Drive line on the deal page shows where that is up to; Settings, then
**Drive folders**, holds the rules for which template is copied and where. The automations behind it are set up in
[Automations](?help=automations).

## The Drive line on a deal

It sits under **Linked across tools**. The first words say where the folder is: **Not created**,
**Quote folder created** or **Moved to the project folder**, with **Open in Drive** once there is one. Below is the
last thing that happened to the folder (made, found and linked, moved to Lost or back, or failed) with the time, and a
line on how folders are made here, such as on entering a stage, and the Delivery folder at Won after approval.

## What a tender folder holds

A tender folder copies its template's folders, with their names. Since v3.56 a template that is switched on copies its
files too, wherever they sit in the template, and each copy starts with the deal's name: a Switchboard tender for Forbes
Hospital gets **Forbes Hospital - SMS Estimating Tool May 2026.xlsx**. Today the Switchboard and NSW templates are switched on;
the ACT mechanical template still copies folders only until it is tidied. A file named DO NOT USE
is never copied. Asking again for a folder that exists finds the files already there and copies nothing twice, even if
the deal was renamed since. A copy you renamed or moved is not found again, so asking again puts a fresh copy beside it;
yours is kept. The history line counts what was made, for example "(9 folders, 3 files)".

## The buttons

An editor sees at most one button; a view-only member sees none.

- **Create tender folder**: an open deal with no folder. If the folder exists, or a request is already waiting, a
  message says so and nothing is made twice.
- **Add a package**: an open deal with a tender folder, for a job that is both mechanical and switchboard.
- **Set up the Delivery folder now**: a won deal with no Delivery folder. It stays greyed out, "needs the job number",
  until the Ascora job number is on the deal. The job number may also arrive when someone confirms the deal's Ascora
  quote on [Links to check](?help=crm-links); when the automation "Delivery folder when the job number arrives" is on,
  the folder then waits for its approval as at Won.

A lost deal offers nothing until it is reopened. A refusal shows its reason under the button.

## While SyncOS is working

The button gives way to a line. **Working** shows what Drive is doing, or says the work is queued behind other
automations: it will run. It also shows while a Delivery folder waits for its approval. **Waiting**, "Drive is switched
off", means your request is kept and runs once Drive is switched on; you need not ask again.

## Approving the Delivery folder

The deal owner, the job's PM or anyone with the Automations tool approves it in the deal's Automations panel. The card
lists the folder name, where it goes, the template and the quote folder it moves; a Note says when SyncOS will reuse a
folder named after the deal from the tenders folder. **Approve** makes it; **Skip** stops it for this deal, and the
button can ask again later. Anyone else sees who it is waiting for.

## When something goes wrong

A failed request shows as Failed in the Automations panel and on the Drive line, and the deal owner and everyone with
the Automations tool are notified. The message says why: usually a folder is missing or SyncOS cannot see it, two
folders share a name (pick one in Drive), the deal has no site name, or no checked rule fits its branch and business
unit. Fix it and press the button again. A message about the Drive sign-in or setup is one for an admin.

## Lost and reopened

When that automation is on, a lost deal's quote folder moves into a folder named Lost: at the top of the NSW tenders
folder for an NSW deal, otherwise at the root of its shared drive. A reopen can move it back. A deal with its Delivery
folder is never moved.

## The folder rules

Settings, then **Drive folders**, is open to every member. **Tender folders** and **Delivery folders** list rule cards:
the name, who it applies to (a branch, business unit, job type, one person's deals, or every deal), the **Template**,
where it is **Made in** or **Goes under**, and a status. **Access OK** means it is in use; **Checking access...** means
not used until SyncOS has checked both folders; **No access** gives the reason.

The starting rules are marked **Default**. ACT and Switchboards tenders go to the company's tenders folder, NSW tenders
to the NSW tenders folder, and a quote folder is looked for in its own branch's tenders folder. Each branch has a
Delivery rule.

An admin keeps the shared rules (**Add a shared rule**); any member but a view-only one can **Add my own rule** for the
deals they own, which wins over shared ones. A rule you may change has **Edit**, **Check again** and **Delete** (deals
then use the next rule that fits; folders made stay put). Paste the Drive links of the template and the destination. A
Delivery rule also names the project folder (it must carry {job}, the job number), the folders the quote folder moves
into, and whether it sits under a site folder. The most specific rule wins.

## Related

- [An opportunity](?help=crm-deal)
- [CRM settings](?help=crm-settings)
- [Automations](?help=automations)
`,Se=`---
keys:
  - crm/links
title: Links to check
chain: CRM, Links to check
tool: crm
views:
  - crm
ask: a group admin
reviewed: v3.91
sources:
  - src/modules/crm/screens/links.js
  - src/modules/crm/screens/deal.js
---
# Links to check

Links to check is a tab in the CRM, after Reports. It lists won and quoted deals not yet linked to an Ascora quote or
job, so that each deal can be joined to the job it became. Each night SyncOS looks at the quotes in Ascora and
suggests, for each such deal, up to three quotes it may have become. Nothing is linked until a person confirms it:
check each suggestion before you confirm it.

The list holds deals won on or after 1 July 2026, and open deals first quoted on or after that date, that have no
Ascora quote number, no Ascora job number and no job number. A deal marked as having no Ascora quote leaves the list.
At the top, **N left to check** counts them.

## Who sees which deals

Links to check uses your seats. You see a deal when your seats give you Edit on deals for it and you have CRM edit
rights in its branch. With no such seat the tab says "Links to check uses your seats. None of your seats gives Edit on
deals." Deals your seats allow but whose branch you cannot edit in the CRM are counted instead: "N deals are for
someone with CRM edit rights in ACT." (or NSW, or Switchboards). Ask for a seat in
[Permissions](?help=settings-permissions).

## A suggestion

Each deal shows its client and value, then its suggestions. Each suggestion is one line with the quote's number, name,
dates and status, such as "Ascora quote Q..., Level 3 controls, quoted 2 Jul 2026, closed 14 Aug 2026, Won", and under it:

- whether the quote's client is the deal's: **Same client** or **A different client name**;
- how the quote's amount compares with the deal's value, never the amount itself: **Same amount as this deal**,
  **Within 1 percent of this deal's value**, **Within 20 percent of this deal's value**,
  **Differs from this deal's value by more than 20 percent**, or **This deal has no value**. Amounts are compared with
  this deal's value as at last night;
- why it was suggested: **same client and same amount**, **similar client and amount within 1 percent**,
  **similar title and client**, or **Title match only, amount differs**;
- the job it became: "Became job J... (on the tracker)", "(not on the tracker)", or
  **No Ascora job found for this quote yet**.

A quote already recorded on another deal is never suggested; the deal says "One quote is held by another deal" (or how
many). A deal whose client changed since last night shows its new suggestions the night after.

## Confirm, Enter a number, No Ascora quote

- **Confirm** records the chosen quote and the job it became on the deal. On a won deal whose quote became a job of
  its own, and when no other deal has that job number, it also sets the deal's job number. A quote that became a
  section or variation of a job records the quote and that number only; the deal is joined to the job without taking
  its job number.
- **Enter a number** records a quote (Q and six digits) or an Ascora job (J and six or seven digits, with a section
  after a dot) that you type, when the right one is not suggested.
- **No Ascora quote** marks the deal as having no Ascora quote (some work is never quoted in Ascora), and it leaves the
  list. **Undo** takes the mark away.

The deal's history records who linked it, and by which quote or job. A number that is already on another deal is
refused, and the message names that deal. Setting a job number on a won deal can start the CRM's automations on the
job number, such as moving the tender folder into a new Delivery folder (it asks the owner or the deal's PM to approve
first), when those automations are switched on.

When the confirmed quote's client is the deal's own and the company has no Ascora customer number yet, the page asks
"Also save this client's Ascora customer number, so its other deals match better?". Saving it needs the right to edit
companies; nothing already saved is replaced.

The buttons are hidden while you are viewing SyncOS as another person.

## On the deal page

A deal won on or after 1 July 2026 with no Ascora quote or job number says, under its Won badge, "This won deal has no
Ascora quote or job number yet." with a link, **Link it on Links to check**, which opens the tab at that deal. An
earlier won deal with none shows only the link **Link to an Ascora quote or job**. A deal marked as having no Ascora
quote shows instead **Marked as having no Ascora quote**, with **Undo** for those who can list it on this tab.

## Related

- [An opportunity](?help=crm-deal)
- [Data](?help=settings-data)
- [Permissions](?help=settings-permissions)
`,Ce=`---
keys:
  - crm/metrics
title: Metrics
chain: CRM, Metrics
tool: crm
views:
  - crm
  - admin
ask: a group admin
reviewed: v3.70
sources:
  - src/modules/crm/screens/metrics.js
---
# Metrics

The Metrics tab is where an admin defines the sales cards people put on their Home: what to count, which deals, how
to break it down, the usual period and the chart. Only admins see the tab. Anyone else who opens it is told it is for
admins, and adds the cards shared with them from **Customise** on the Home.

## The list

Every metric you can see, with the source it counts, who it is shared with, whether it is on everyone's Home to start
with, who made it and when it last changed. **New** starts a metric. **Edit**, **Duplicate** and **Delete** act on one
row. Delete asks first, because it removes the card from everyone's Home. The two system metrics, Quotes sent and
Conversion, cannot be changed or deleted: press **Duplicate** to start a draft from one.

## What each source counts

- **Quotes sent**: a quote is counted once, the first time its deal reaches Proposal Made or later; Budget Pricing
  counts, On Hold does not. It is dated by that day, and the value is the deal's value today.
- **Won and lost**: deals won or lost, on the day they closed. It is the same sum the Win/loss report does, so the two
  agree for the same dates.
- **Open pipeline**: open deals that are not archived, by their expected close date. Its periods look forward.
- **New opportunities**: every deal, on the day it was created.

## Making a metric

The editor is one page in ten parts, with a live preview beside it that redraws a moment after each change:

1. **Title** and a one-line description, shown when someone adds the card.
2. **What to count**: one of the four sources.
3. **Figures**: tick one to four. The first is the headline; use Up and Down to change the order.
4. **Only include**: the CRM search bar, filters only. Status and period are left out, because the source and the
  card's period decide those.
5. **Also show**: up to two comparisons (below).
6. **Break down by**: business unit, salesperson, branch, stage or lost reason, as the source allows.
7. **Usual period**: where the card starts; each person can pick another on their own card.
8. **Chart**: figures, table, bars or trend by month, and the sizes the card may take.
9. **Whose figures**: each person sees their own (admins can switch), or everyone sees the whole team's figures.
10. **Share with**: just me (a draft), a branch or everyone, and whether it goes on everyone's Home to start with.

Press **Save**. If something cannot be saved, the reason shows beside the part it is about. Leaving with unsaved
changes asks first.

## With and without: comparisons

A comparison shows the same figures again with extra filters, under each figure. Give it a label and its filters. The
shipped Conversion card uses one: Excluding strategic bids: Tags, none of, Strategic bid. The same works for anything
the filters can say, such as one branch, or without a repeat client.

## Sharing, and the Home

A draft is yours alone while you try it out. Shared with a branch or with everyone, anyone it reaches can add it from
**Customise** on their Home, and with "Put it on everyone's Home to start with" it appears there until they remove it.

## Related

- [Home](?help=home)
- [Activities, Forecast and Reports](?help=crm-activities)
- [An opportunity](?help=crm-deal)
`,Oe=`---
keys:
  - crm/pipeline
  - crm/list
  - crm/calendar
title: Pipeline, List and Calendar
chain: CRM, Pipeline
tool: crm
views:
  - crm
ask: a group admin
reviewed: v3.87
sources:
  - src/modules/crm/screens/pipeline.js
  - src/modules/crm/screens/board.js
  - src/modules/crm/screens/list.js
  - src/modules/crm/screens/calendar.js
  - src/modules/crm/screens/searchbar.js
  - src/modules/crm/screens/dialogs.js
  - src/modules/crm/lib/filter.js
---
# Pipeline, List and Calendar

These are three views of the same deals. The Pipeline is a board of cards by stage, the List is a table, and the
Calendar places deals on their expected close date. The search, the filters and the grouping carry across, so you can
switch view without losing what you were looking at.

## Searching and filtering

Type in the search bar and pick what to search: the opportunity title, customer, contact, salesperson, tag, site
address or job number. **Filters** opens three columns:

- **Filters**: My pipeline and Unassigned; a branch; a date period on Created, Expected close or Closed (this month,
  last quarter, this financial year and so on, or **Custom range...**); Open, Won, Lost or On hold; the flags Target,
  Stale, Overdue activity, No next activity and Close date passed; and Primary customer only.
- **Group by**: Salesperson, Branch, Business unit, Stage, Customer, City, Tag, Lost reason, Source or Project / site,
  and a date by year, quarter, month, week or day. **Add custom group** offers a few more.
- **Favourites**: **Save current search** with a name, tick **Default for me** to open the view with it, and choose
  **Shared with** Just me, My branch or Everyone. You can delete your own favourites.

**Add custom filter** builds rules of your own (a field, a test such as contains or between, and a value), matched all
or any, with nested groups; its fields include Job type, Job number (exact), Outcome, Drive folder and the project dates
(Equipment delivery to site, Project start, Project duration (weeks) and Project completion). A date can be tested with
is, before, after, between, within the last N days, in the period, **is blank** or **is not blank**, so you can find
the deals still missing a project start, for example. Project duration (weeks) takes =, <, between and the rest, and
**is blank** or **is not blank**; a deal with no duration matches none of the comparisons except **not =**. **Modify**
shows the whole search as rules you can edit or clear.

## The Pipeline

One column per stage, with its count, its value and a thin bar of the cards' activity: planned, due today, overdue or
none. Click a segment of the bar to show only those cards; click it again to clear. Use **-** to fold a column and click
a folded strip to open it again; **+** adds a deal straight into that stage. A long column shows **Load more**.

Drag a card to another column to change its stage, or use the card's **...** menu (Move to). Dropping on Lost or Won
opens its window first. If you group by Salesperson or Branch, the columns become people or branches, and a drop changes
that field instead. On a card, the stars set its priority and the dot opens its planned activities, where you can mark
one **Done** or schedule another. A card flagged stale has had no stage change and no activity for the company's stale
period.

**Board options** sets which fields the cards show, the density, your own stale days per stage (they only colour your
markers) and what the column totals show: Total value, Weighted value (the amount times the deal's probability) or My
stage weighting (your own weight per stage). These are saved for you alone; **Reset to standard** puts them back.

## The List

A table of the matching deals, open ones by default, with the Job type column among the standard ones. Click a heading
to sort; **Columns** picks the columns (Delivery, Start, Weeks and Completion show the project dates); **Export CSV** downloads the rows on screen (logged first). The strip above counts the rows
shown, open, stale and won. With a group-by, the rows fold into groups with a subtotal. Click a row to open the deal.

## The Calendar

**Month** or **Week**, with **< Prev**, **Today** and **Next >**. Deals sit on their expected close date, or choose
Created or Closed from the select. Drag an open deal to another day to move its expected close date; won and lost deals
stay put.

## New

**New** opens a quick add: title, customer (a new name creates the company), contact, site, branch, business unit, job
type (optional, from the branch's list), value, close date, salesperson, stage and tags. **Full intake...** adds the
job number and the tender closing date. As you type, possible related deals appear: link one as related, open it if it
is a duplicate, or mark it not related.

## Phone

The Pipeline shows one column at a time with a column picker, and cards move with their **...** menu. The List becomes
cards and the Calendar an agenda by day.

## Related

- [The CRM](?help=crm)
- [An opportunity](?help=crm-deal)
- [Pivot and Graph](?help=crm-pivot)
`,Ee=`---
keys:
  - crm/pivot
  - crm/graph
title: Pivot and Graph
chain: CRM, Pivot
tool: crm
views:
  - crm
ask: a group admin
reviewed: v3.82a
sources:
  - src/modules/crm/screens/pivot.js
  - src/modules/crm/screens/graph.js
---
# Pivot and Graph

Pivot and Graph summarise the deals your search matches, so you can see the pipeline by month, stage, salesperson or
branch without exporting it. Both use the same search bar as the other views, and the search's group-by sets the rows.
[Reports has the seat-based version of this](#reports), where you can save, share, print and pin what you build.

## The Pivot

Rows start as Created by month and columns as Stage. Click a header's + to split it by another field (up to three
levels per axis), and its - to collapse it. **Measures** picks one or more figures: expected revenue, weighted revenue,
count, average probability, average days to close or average days in stage. **Flip axes** swaps rows and columns;
**Expand all** and **Collapse all** open or close every level; **Download CSV** saves the grid (logged first). Click a measure heading
to sort by it. **Compare to** shows the previous period or previous year under each figure, and only works when the
search has exactly one date period.

## The Graph

Choose **Bar**, **Line** or **Pie** and one measure. The first group-by is the x axis and the second gives the series.
Bars and lines can be **Stacked**, lines **Cumulative**, and the order natural, descending or ascending. More than eight
series fold into Other. **Show table** lists the figures under the chart.

## Opening the deals behind a figure

Click any figure in the Pivot, or a bar, point or slice in the Graph, to open the List filtered to exactly those deals.

## Related

- [Pipeline, List and Calendar](?help=crm-pipeline)
- [Activities, Forecast and Reports](?help=crm-activities)
`,xe=`---
keys:
  - crm/settings
title: CRM settings
chain: CRM, Settings
tool: crm
views:
  - crm
  - admin
ask: a group admin
reviewed: v3.87
sources:
  - src/modules/crm/screens/settings.js
  - src/modules/crm/screens/drive-rules.js
  - src/modules/crm/index.js
---
# CRM settings

Every member has the Settings tab. An admin sees two buttons at the top, **CRM settings** and **Drive folders**; anyone
else goes straight to Drive folders, the rules for each deal's Google Drive folders, which have their own page:
[Drive folders](?help=crm-drive). The CRM settings below are for admins. Every change saves when you leave the box, and
a refusal shows its reason under the control.

## The sections

- **Stale rule**: how many days with no stage change and no activity make a deal stale, for everyone, plus an optional
  number per open stage (blank uses the rule).
- **Drive folders**: **Open the Drive folder rules**, and for an Automations holder
  **Set the tender folder stage in Automations**, since the stage that makes the tender folder is set there.
- **Job numbers**: the switch to issue a job number when a deal is entered. It stays off while job numbers are typed
  from Ascora. Below it, **Seed the series** sets the next number of the job series.
- **SOA numbers (Switchboards)**: the switch to issue SOA numbers from the CRM, and **Seed the SOA series** to set the
  next number. The switch is refused until the series is seeded.
- **Reassign owner**: type the from and to e-mail addresses and a reason, then **Reassign**. It moves every deal, undone
  activity and company of one salesperson to another, with a history line on each deal, and the message counts them.
- **Branch grants**: give a member another branch to edit, or remove one. An editor edits their own branch's deals plus
  any branch granted here, at once.
- **Tags** and **Lost reasons**: rename, add or switch off (Active). A tag has a tone; a lost reason can need a note or
  name a competitor.
- **Business units**: add a unit to a branch and set the order they are listed in.
- **Stages**: rename a stage or choose whether it is folded on the board. Their order and meaning are fixed.
- **Automations**: how many CRM automations are on, with a link to them for an Automations holder.

## Related

- [The CRM](?help=crm)
- [Drive folders](?help=crm-drive)
- [Automations](?help=automations)
`,Ie=`---
keys:
title: The CRM
chain: CRM
tool: crm
views:
  - crm
ask: a group admin
reviewed: v3.87
sources:
  - src/modules/crm/index.js
  - src/modules/crm/lib/consts.js
  - src/modules/crm/screens/searchbar.js
---
# The CRM

The CRM is where the company keeps its sales work: every opportunity (a deal), the companies and people it is quoted to,
and the calls, meetings and notes that move it along. It has taken over from Odoo, which is no longer used for sales.
The stages are Odoo's, in the same order, so a deal reads the same here as it did there.

## The three kinds of record

- **Opportunities**: one per job you are pricing or chasing. Each has a value, a probability, an expected close date, a
  salesperson, a branch and business unit, a job type, tags, a site, its Drive folders and its own page with a timeline.
- **Companies**: builders, contractors, consultants and end users. One deal has a primary customer and can be quoted to
  more clients as well.
- **People**: the contacts at those companies. A deal names its contacts; a person's page shows every deal and activity
  they are part of.

## The stages

Deals move through the fourteen stages from Prospects to Lost. Won, In Progress, Completed and Lost are folded on the
board by default, because the board is for the work still open. Won and Lost each ask a few questions first (the won
value and acceptance, or the lost reason). A lost deal is archived: it leaves the board and comes back with the Lost
filter.

## Finding your way around

The tabs across the top are the views and pages: **Pipeline**, **List**, **Calendar**, **Pivot** and **Graph** are five
views of the same deals; **Contacts**, **Activities**, **Forecast**, **Reports** and **Links to check** are pages of
their own (see [Links to check](?help=crm-links)); and
**Settings** holds the Drive folder rules for everyone and the CRM settings for an admin. An admin also has
**Metrics**, where the sales cards on the Home are defined (see [Metrics](?help=crm-metrics)). The word at the right
of the search bar says **live** while colleagues' changes are arriving as they happen, and **reconnecting** when the
connection has dropped for a moment.

## The search bar every view shares

Type in the search bar to search opportunities by title, customer, contact, salesperson, tag, site address or job
number; pick a suggestion and it becomes a chip. **Filters** opens the filters, the group-by and your favourites. Each
chip has an x to remove it, and Backspace in an empty box removes the last one. The search travels with you when you
switch views, lives in the page's link (so a pasted link opens the same search) and each view remembers the last search
you used on it. See [Pipeline, List and Calendar](?help=crm-pipeline) for the filters in detail.

## Who sees what

Anyone with the CRM view can open the CRM, and every CRM member sees every branch's deals. Changing them is limited by
branch. A VIEW ONLY member reads everything and cannot change anything. An editor changes the deals of their own
branch, plus any branch an admin has granted them in Settings, and can add a Drive folder rule of their own. An admin
also deletes deals and keeps the settings: the stale rule, the tags, the lost reasons, the business units, the stage
labels and the shared Drive folder rules.

## Related

- [Pipeline, List and Calendar](?help=crm-pipeline)
- [An opportunity](?help=crm-deal)
- [Companies and people](?help=crm-contacts)
- [CRM settings](?help=crm-settings)
`,Me=`---
keys:
  - estimator/e
title: The estimate editor
chain: Estimator, An estimate
tool: estimator
views:
  - estimating
ask: a group admin
reviewed: v3.104
sources:
  - modules/estimator/MODULE.json
---
# The estimate editor

Opening an estimate from the list brings you here. The screen has three panes: the **Library** on the left (kits,
equipment, materials, labour norms and labour rates), the **estimate tree** in the middle, and the **detail** of the
selected item on the right. The tree starts narrower, so the detail has the room; drag the dividers to resize a pane. Your changes save to the server as you work; the line
in the header says when the last save landed.

## The header

- **The estimate name** (click to rename), the **Status** and the **Rev** chip, which opens the Revisions panel. The
  job number shows here only on a very wide screen; it is always in the job's Node info.
- **New**, **Open** (back to the list), **Import file** and **Export**, which copies the estimate file with every
  revision.
- **Re-price...**, **Send to tracker...** and **Hand to Claude** (see below), and **Library file** for your library.
- **Undo**, **Redo**, **Hide 0 qty**, **Cable calc** (a one-off cable sizing, not saved) and **Help**, the how-to
  guide in a new tab.

On a narrower screen the file actions fold into one **File** menu, and a button opens the Library as a drawer. On a
phone everything sits in **Menu**, and a tab bar at the foot switches between **Library**, **Estimate** and
**Detail**; dragging is off there, so use **Add**.

## Building the tree

Each row is a quantity and a name, and the totals roll up to the job at the top. **Drag** a kit, an equipment
template, a material or a labour norm from the Library onto a row (above, below or into it), or use **Add** on the
library row. A row's **+** menu adds child nodes, points components and cost lines, copies and pastes, saves to the
library, and sets the colour, section, package, board and **BMS labour**. Click a quantity or a name to change it.

In **Add points component...**, click a type to add all its points, or open its arrow, tick the points you want and
choose **Add selected points**.

## The detail tabs

Select a row, then use the tabs on the right: **Node info**, **Scope**, **BOM**, **Points**, **Summary**, **Packages**
and **Boards**. Summary, Packages and Boards are about the whole job.

- **Node info**: the everyday fields first; **More** opens the rest. **Cost lines** is a table, one row per line,
  its description typed straight into the row, with a menu (**Edit details**, **Change part...**, **Move up**,
  **Move down**, **Delete line**). **+ Add line** picks the kind; a labour line takes an optional description. A kit
  labour line's note saying where its hours came from stays when you type a description (read only, **Note:** in its
  details).
- **Points**: **Add from library...** ticks points from any equipment type, and **Set wiring for all** gives every
  point of one type the same wiring type. Each part is one slim line; point at the row for its buttons: the pencil
  prices it by hand, swap picks another price-book part (type its SKU or three letters of its name), the cross removes
  it and **+** adds one. A picked part prices and re-prices
  like any other part and lands in the BOM, and replacing an unmatched part clears its warning. Choosing another field
  connection still replaces all the point's parts (a notice says how many you had chosen; Undo brings them back).
  The **Field connection** picker lists the active connections in the table's order; a renamed one shows under its new
  name, and a point on a retired one shows it marked "(retired)" and keeps its parts
  ([Field connection parts](?help=estimator-settings-connections)).
  A valve, damper actuator, DOL starter or thermal meter point shows a chip in the **Size** column: click it to pick
  the size from the size tables ([Sizing a point](?help=estimator-points-sizing)).
  The header names the equipment type the points came from and its version, for example "Type CHILLER-AIR-01 v2",
  with "(the standard type is now v3)" when an admin has saved the type since, and "(retired)" for a retired type.
  The estimate's points never change by themselves: a sent price never moves.
- **BMS labour** (on a kit's Node info): its engineering, graphics, commissioning and installation, calculated or typed
  (see below).
- **Cable**: in an item's Electrical section, **Calculate...** sizes the cable; **Save to item** keeps it and
  **Add cable cost line** prices it. The Boards tab lists every item's cable. It is an aid, not a design certificate.

## Edit points: every point in one list

Select any row other than a Points row (the job row for the whole job) and open **Points**. **Edit points** is the first
view: every point under that row, kit after kit, edited in place.

- Each kit's heading starts with the equipment's name, for example "EF-1". The heading and the column names stay at the
  top while you scroll through its points.
- The arrow on a heading opens the kit's **Options**, its per-unit counts and its labour and installation lines.
  **Open kit** goes to that kit alone.
- Find points with the search box, the **Type** filter and **Hide unticked**. Kits at quantity 0 are counted, not listed.
- **Set wiring for all** covers every kit listed: it says how many points change, and one Undo puts them back.
- **Export CSV** gives the rows shown. **Tree**, **By type**, **By kit** and **By controller** are the other views.

## BMS labour: calculated or typed

The Estimator works out a kit's hours from its points and the labour norms. You can type any of the four activities
yourself, in the same lines table under a kit's heading in **Edit points**, under a single kit's points, or in
**BMS labour** on its Node info.

- Beside **Engineering**, **Graphics**, **Commissioning** or **Installation**, change **Calculated** to **Manual**. The
  lines fill with the calculated figures, so the price does not move; then type over what you want to change. The
  calculated figure stays beside each one. **Reset** puts one line back, and **Add line** adds a line of your own.
- **Engineering and graphics** take the hours for the **first** unit and for each **repeat** unit: a kit with a quantity
  of 5 costs the first once and the repeat four times.
- **Installation** takes hours and materials in dollars per point for each **wiring type** on the kit, and an allowance
  per unit. **Commissioning** takes hours per point, device or unit.
- **All manual** and **All calculated** switch the four together; **Inherit** makes the kit follow the item above it.
  Going back to Calculated drops what you typed: a message says how many lines went, and Undo brings them back.
- **Filled from norm**: something new on a typed kit (another wiring type, another application) is priced from the norm,
  with a warning until you type a figure or press **Accept**. A 0 you type stays 0. An older estimate's manual kit may
  say **not priced** instead: that part is priced at 0, as it always was.
- **Copies**: a duplicate, a paste or a library kit keeps its typed figures, so its first-unit hours are charged again
  on every copy, and the copy has a warning. Lower the copy's first figure, or press **Keep the figures** if it is right.
  One kit with a quantity charges the first unit once.
- One list can cover several kits when it is switched on an item above them; each kit then says where its figures are.

An estimate with typed activities needs this version of the Estimator: if a screen says it cannot open one, reload the
page.

## Revisions, brands and re-pricing

The **Rev** chip lists every revision with who made it and its cost and sell. **Open read-only** shows an older one;
**New revision** copies the current one as the next and freezes the old. **Change brands...** on the job's Node info
and **Re-price...** both show a preview first; nothing changes until you apply, and each makes a new revision.

## Sending to the tracker

**Send to tracker...** asks for the job details and the plan (one job or one per section, the months and the spread),
then confirm. A draft becomes issued, the revision is frozen, and the tracker opens its import preview. A won, lost or
archived estimate cannot be sent.

## Handing an estimate to Claude

Once Claude is connected (see [Claude](?help=shell-claude)), **Hand to Claude** lets it edit the estimate you have
open. It is offered to an editor or admin on an estimate you are editing, not a restricted one; on a narrower screen
it is in the menu. Your changes are saved, your hold on the estimate is released and your view goes read-only: the
save line says **With Claude** and the view updates as Claude's changes land. After half an hour with no change it
stops checking until you press **Check now**.

Press **Take back** when Claude is done to edit again; if Claude is still writing, try again in a moment. Leaving the
estimate (the list, another estimate, closing the tab) also ends the hand-over; a reload does not.

Meanwhile nobody holds the estimate. A colleague who opens it while Claude is saving sees it read-only; if they open
it between Claude's changes they can edit it, and Claude and your Take back are refused until they close it.

## Related

- [The Estimates list](?help=estimator)
- [Library, materials and labour norms](?help=estimator-library)
- [Sizing a point](?help=estimator-points-sizing)
- [Importing an equipment schedule](?help=estimator-schedule-import)
- [A job from an estimate](?help=tracker-import-estimate)
`,_e=`---
keys:
  - estimator/handovers
title: Hand-overs
chain: Estimator, Hand-overs
tool: estimator
views:
  - estimating
ask: a group admin
reviewed: v3.104
sources:
  - modules/estimator/MODULE.json
---
# Hand-overs

The Hand-overs tab lists every estimate that has been sent to the Budget Tracker with **Send to tracker** and imported
there. Each row shows the estimate (click it to open it), the revision sent, the job number, when it was sent and by
whom, and **Foots**: yes when the tracker's import added up to the revision, no when it did not. **Refresh** reads the
list again. Nothing on this tab changes anything.

## Checking a hand-over

**Check** compares the revision's sell, for the whole job or section by section, with the forecast the tracker now
holds for the job and each of its section jobs. Each part shows the quoted figure, the tracker's forecast, the
difference, and whether it is within a dollar or off. A part the tracker cannot find says so. Use it after someone has
changed the plan in the tracker, to see whether the job still matches the quote.

The Check reads the tracker, so it needs the Invoicing view. Without it you see the list but the Check says it needs
that view.

## Related

- [The estimate editor: Send to tracker](?help=estimator-editor)
- [A job from an estimate](?help=tracker-import-estimate)
`,Re=`---
keys:
title: Learned kits
chain: Estimator, Library, Learned kits
tool: estimator
views:
  - estimating
ask: an estimating admin
reviewed: v3.104
sources:
  - modules/estimator/MODULE.json
---
# Learned kits

A learned kit is a kit SyncOS drafts from past estimates, for a schedule wording that no equipment type or kit covers
yet (a kitchen exhaust hood controller, say). You check the draft, change what you need and approve it. It joins the
library only when an estimator approves it, in the shared folder **Learned kits**.

In the Review step of [an equipment schedule import](?help=estimator-schedule-import), use **Propose a kit** on a row
that is not matched to a type. SyncOS looks through the issued and won estimates of every branch for items like the
row. Draft, lost and archived estimates never count. It needs at least 2 estimates: with fewer, it says how many it
found and stops. If most of them priced the item as one equipment type, it offers that type instead: **Use type** sets
the row's match, or **Show the kit anyway**.

The draft shows the kit's own lines, then each part one level down with its lines (deeper parts are not learned). Each
line has its description, kind, quantity per unit, hours or unit cost, and how many estimates it was seen in, such as
"in 3 of 4". Each figure is the middle value of those estimates, and a material found in the current price books takes
the book price. Lines seen in fewer than half the estimates sit under **Seen less often (not included)**, each with an
**Include** tick.

Press a line's count ("in 3 of 4") to see its estimates. An estimate you can open is listed with its name, job
number, revision, whether it was issued or won, and its value. Estimates from other branches help too, but they are never named: each is counted
only as "another branch's estimate", with no name, job number or value. Their lines and values count towards the kit,
but one such estimate alone never sets a figure. When only one other branch estimate has a value, the figure comes from
yours and says "1 other branch estimate not used for the figure". A line seen only in another branch's estimate has
no figure: type one before you approve, or leave the line out.

Before you approve, give the kit a name not already used in Learned kits, and include or leave out any line or part.
You can change a line's description, quantity per unit or hours (a labour line has no description of its own), and a
part's name and quantity; what you type is marked "edited by you". Unit costs are changed after approval, by an
estimating admin. At least one line must stay included. Never put an estimate's name or
job number in the kit: the draft warns you and the approval is refused. If the schedule's own wording holds one, rename the
kit. New lines, points, controller settings and boards are also added afterwards by an estimating admin.

**Approve** adds the kit to Learned kits, with a note of how many estimates it was learned from (and the schedule's
wording, unless you renamed the kit), and sets it as the row's match. Everyone with the Estimator can use it at once. **Not now** closes without saving anything; the draft
expires after 24 hours. In the library the kit shows "Learned from 3 estimates" (with its own number), which opens
where its lines came from. Once approved, only an estimating admin changes, moves or deletes the kit; the library then
shows "edited since approval".

## Related

- [Importing an equipment schedule](?help=estimator-schedule-import)
- [Library, materials and labour norms](?help=estimator-library)
`,Pe=`---
keys:
  - estimator/library
  - estimator/materials
  - estimator/norms
title: Library, materials and labour norms
chain: Estimator, Library
tool: estimator
views:
  - estimating
ask: a group admin
reviewed: v3.104
sources:
  - modules/estimator/MODULE.json
---
# Library, materials and labour norms

The library is everything you build an estimate from. The **Library**, **Materials** and **Labour norms** tabs at the
top of the Estimator open it on its own, with no estimate open, so you can look things up or tidy your kits. The same
library is the left pane of the estimate editor, where every row can be dragged into the tree or added with **Add**.

It has five tabs: **Assemblies**, **Equipment**, **Materials**, **Labour norms** and **Labour rates**.

## Assemblies (kits)

A kit is a ready-made bundle of materials and labour, kept in folders. Search by name, make a **New folder**, and use
**Import** and **Export** to move kits as a file. Each folder and each kit has a menu:

- In your own folders you can add a sub-folder, rename, move a kit to another folder, duplicate and delete.
- Shared folders are kept by an estimating admin; their menu says so. On a shared kit you can choose
  **Edit (a copy in the estimate)**, which changes only the copy in your estimate, or **Duplicate into my folder** to make your own
  version.

**Learned kits** is a shared folder of kits drafted from past estimates and approved by an estimator while
importing an equipment schedule (see [Learned kits](?help=estimator-learned-kits)). Each one shows "Learned from 3 estimates"
(with its own number), which opens where its lines came from; estimates you cannot open are counted there only as
another branch's estimate. Once an estimating admin has changed the kit, it also shows "edited since approval".

When newer standard kits are available, a line under the Library heading offers an estimating admin
**Update standard kits**; dismiss it and it stays away until the next version.

## Equipment

Templates for common plant and devices, grouped by type. Adding one takes its controller, sensor
and valve parts from the estimate's brands. To add only some of a template's points, use **Add points component...**
on a row of the estimate, or **Add from library...** in its Points tab (see the estimate editor). Each type shows its
version. A retired type is not listed: an estimating admin retires and restores types in Settings, under
[Equipment types](?help=estimator-settings-types).

## Materials

In Browse, a part's details offer **Add to point** (with the point's name) for the row of the Points grid you clicked last (it is
tinted), while that points node is selected on its Points tab.

Materials opens in **Browse**: pick a supplier (with the date of its price book in force), then a category, then the
parts list, which you can filter and sort. Type in the search box to switch to **Search** across the suppliers, with
chips to narrow it; use at least three characters, a part number or words such as a colour and a size. Each part shows
its unit, trade price, list price and book. A part with no trade price is added as **P.O.A.** until a price is
confirmed.

## Labour norms

A read-only reference of labour hours per item: the ESTILEC labour units. Search by item code, words or size, filter by **Page** and **Family**, and
switch between **All** and **P.O.A.** (items with no product in our books yet). Where an item can be installed in more
than one way, chips let you choose the situation. In an estimate, **Add** puts the norm in as a component, and the
row's menu offers **Add labour line only**. The heading names the source: an internal reference, never for clients or
suppliers. No one edits norms here.

## Labour rates

The rate classes the open estimate uses, which turn hours into cost.

## Who maintains what

You keep the kits in your own folders. Any estimator can add a learned kit to Learned kits; after that, an estimating
admin keeps it. An estimating admin keeps the shared folders and the standard kits, and the
rate classes new estimates start with (see Estimator settings). The labour norms, the ESTILEC labour units, are loaded
centrally and cannot be changed in the Estimator. The suppliers' price books are loaded by Claude on request: when a new
book arrives, ask an estimating admin and it is loaded for everyone.

## Related

- [The estimate editor](?help=estimator-editor)
- [The Estimates list](?help=estimator)
- [Estimator settings](?help=estimator-settings)
`,Le=`---
keys:
title: Sizing a point
chain: Estimator, An estimate, Points, Size
tool: estimator
views:
  - estimating
ask: an estimating admin
reviewed: v3.104
sources:
  - modules/estimator/MODULE.json
---
# Sizing a point

The Estimator can pick the right size of control valve, damper actuator, DOL starter or thermal meter for a point. It
works on a point whose field connection belongs to a size table (an estimating admin keeps the tables: see
[Size tables](?help=estimator-settings-sizes)). If the Estimator was open before this release, reload the page.

## The Size panel

On the **Points** tab such a point shows a chip in the **Size** column, between Field connection and Parts. Click it to
open the **Size** panel beside the grid. Choose the brand (the estimate's valve brand comes first; DOL starters and
thermal meters use the table's own brand) and enter ONE size:

- a valve: a pipe size (DN) or a flow in l/s, with the pressure drop (20 kPa unless you change it) and Auto or PICV;
- a damper actuator: a torque in Nm or the damper's face area in m2, and Spring return if it is one;
- a DOL starter: the motor kW and, if you have it, the nameplate current;
- a thermal meter: a DN, and Insertion for an insertion meter.

The pick shows as you type: the rule in one line, each part with its price book and edition date, the set cost, any
marks, and the difference from what the point holds now. **Apply size** writes the parts to the point in one undo
step; **Clear size** puts back the field connection's default parts; **Show the whole table** lists the sizes either
side. The pick is a budget selection: confirm it against the supplier's data before ordering.

## The marks

- **P.O.A.** (price on application): SyncOS has no price for a part. It is not in the current price book, or it has
  no part number yet (the actuator for a large flanged ball valve, for example). The part is still applied; get a
  price before you quote.
- **Unconfirmed**: the supplier has not confirmed that this valve and actuator go together. Belimo's flanged globe
  valves from DN65 to DN150 with the EV24A-SR-TPC actuator are marked so, and the spindle sealing kit is not in their
  set price. Check with the supplier before ordering.
- **Assumed**: the pairing follows the supplier's usual range by size but their book does not state it. Check the
  close-off and the torque.
- **Budget only**: the price comes from a price book a year old or more, or with no date. Today every NHP starter
  (May 2025 list), every priced Schneider part (June 2024 list) and every Dwyer thermal meter (the Dwyer list has no
  date in SyncOS) shows it. Get a current price before quoting firm.
- **Partly priced**: some of that brand's sizes in the table have no price yet. Siemens is priced from its 2027 list;
  four threaded PICV bodies at DN40 and DN50 are not in that list and show P.O.A.

## How the pick is made

By flow, a valve needs a Kvs of 36 times the flow over the square root of the pressure drop, and the smallest valve
that covers it is picked; by DN, the table's default for that size. A damper actuator by torque is never weaker than
the torque you enter; by area it follows the size bands. A spring-return actuator larger than the table holds is
refused, naming the largest. A DOL starter is chosen on kW; with no current entered it is assumed from the kW and the
panel asks for the nameplate current. At 55 kW the assumed current is above every overload in the table, so the
overload shows P.O.A. until you enter a nameplate current one covers.

## The chip

- **A size** (DN25, 0.8 l/s, 10 Nm, 7.5 kW): the point still holds exactly the parts the size gave it.
- **Edited**: a part was changed, removed or priced by hand since. Re-apply or clear it.
- **Default** (sized by default): the point has the field connection's default parts and no size. A count and a
  filter at the top of the Points tab find them; the estimate's checks list them as information only.
- **By hand**: no size, and a part was chosen by hand.

Nothing moves by itself. A change to a size table or a new price list leaves sized points alone until you apply again
or run **Re-price**. Changing the estimate's valve brand shows the new picks in its preview first. An issued or
read-only revision shows the size it was given, never today's pick.

## Asking Claude

Claude can size a point through the connector, read the size tables, and work a pick without touching an estimate. It
shows every change first and saves only on your yes.

## Related

- [The estimate editor](?help=estimator-editor)
- [Size tables](?help=estimator-settings-sizes)
- [Field connection parts](?help=estimator-settings-connections)
`,We=`---
keys:
title: Importing an equipment schedule
chain: Estimator, Import equipment schedule
tool: estimator
views:
  - estimating
ask: an estimating admin
reviewed: v3.104
sources:
  - modules/estimator/MODULE.json
---
# Importing an equipment schedule

A tender's mechanical equipment schedule can come into an estimate in one go. Open the estimate for editing, then choose
**Import equipment schedule...** from the **File** menu (on a phone, from **Menu**). It is greyed out, with the reason
when you point at it, unless you hold the estimate, it is the current revision and it is not handed to Claude. SyncOS
reads .xlsx and CSV files. The import is fetched the first time you open it, so you may see "Loading..." for a moment. If
it says it could not be loaded, check the connection and press **Try again**; if that does not help, reload the page. A
schedule in a PDF or on a drawing is not read here: ask Claude to read it into a
spreadsheet and import that, or to import the rows for you ([Using Claude with SyncOS](?help=shell-claude)).

1. **File.** Choose the schedule (.xlsx or .csv, up to 5 MB). It is read in your browser, never uploaded or stored. With
  more than one sheet, pick the sheet; hidden sheets are skipped. Formulas are never run: a formula cell reads as its
  saved value, and one with no saved value reads empty (open the file, save it and choose it again).
2. **Columns.** The top rows are shown with the header row shaded. Correct **Header is row** and **Header has** if the
  guess is wrong. Each field (Tag, Description, Type, Qty, Unit, Section, Location, kW, Full load current, Phases,
  Voltage, Starter, Fed from) takes a column or (none); Description is required. A column whose heading is an
  exact match is marked "detected"; any other find is marked "check", so look at it. A sheet laid out like one you
  imported before picks up the same columns ("saved layout"). See **The quantity column** below.
3. **Review.** One line per row, with identical rows already grouped (see below). Blank, total and subtotal rows are
  skipped and counted.
4. **Preview.** Where the items go (the top of the estimate, or the item selected when you opened the import), the
  boards and sections that will be added, each with a tick, and the totals before and after.
5. **Import.** Everything lands as one step and saves at once. **Undo** takes the whole import back out.

**Back** works until you import; **Cancel** discards everything and nothing is remembered. Going back and on keeps your
changes on the Review. If you pick another sheet, header row or column, the rows are read again, and the Review says at its
top: "The sheet or its columns changed, so this list was read again. Changes you made here before were not kept."

**The quantity column.** Only an exact heading such as Qty, Quantity or No. off is marked "detected". Anything else, a
plain "No." included, is marked "check". If it is right, press **Confirm this column**; if not, pick the right one.
Importing without confirming does not count: the layout is saved without its quantity column, and the next file asks again.
A "No." or "Item" column that runs 1, 2, 3 is a list of row numbers, not quantities. SyncOS leaves it out, and with no
quantity column it says "read as row numbers" beside the Qty picker. A measured amount, such as "Air Quantity (L/s)", is
never taken. A heading such as "Exhaust Fan Qty" is not found either: pick it yourself. With Qty at (none), every row
counts as 1.

A file that cannot be used is refused with a sentence saying what to do, for example "this file is an old .xls workbook
or a password-protected one: save an unprotected .xlsx or CSV and choose it again" or "the import is too large for one
estimate: split the schedule". A sheet can have up to 2,000 rows with content, and a CSV file up to 1 MB.

SyncOS matches each row to an equipment type, and shows a band in words with a confidence figure:

- **Matched**: the wording is a type's code or name, or a remembered wording. Accepted already.
- **Suggested**: one type is a clear favourite. Check it and **Accept** (or **Accept all suggested**). A suggestion left
  unaccepted lands unpriced.
- **Possible**: nothing is filled in; **Change** offers the top three.
- **Unmatched**: the row lands unpriced unless you pick something or skip it.

**Change** picks any active type, or a library kit instead, or **No match (land unpriced)**. Untick **Include** to
skip a row. The band then reads **Accepted** or **Picked**. Identical rows arrive as one line with the quantities added; **Ungroup** splits them and **Group** joins
them again. On a row not matched to a type, **Propose a kit** drafts one from past estimates
([Learned kits](?help=estimator-learned-kits)).

A quantity that is not a number blocks only that row. These notes never block, but look at each one:

- "qty blank: 1 assumed": the cell was empty.
- "merged cell: check": the quantity cell is merged across several rows or columns. Each row keeps the figure as read, so
  one total may be counted on every row.
- "large or part quantity: check": the quantity is above 500 or not a whole number, on the row or in a group's total. Type
  the quantity yourself to clear it.

kW, full load current, phases, starter and **Fed from** are optional columns. A value read is written on the item; any
other stays at the type's default, shown as "type default". A cell that cannot be read is flagged but never blocks.
Phases can come from the Voltage column. A board name not yet in the estimate is marked "new" and is added with it.

When the import saves, each row whose match you accepted from a suggestion or picked yourself, with **Remember** ticked,
is remembered for the whole company: next time that wording matches at once, as "Remembered". A wording can point at a
type or at a kit in a shared folder. The tag is never used. If a wording was already remembered as something else, the
first one stays, and the Done step says so. An estimating admin changes remembered wordings in Settings, under
[Schedule words](?help=estimator-settings-types). In a restricted estimate nothing is remembered and **Propose a kit**
is off.

## Related

- [The estimate editor](?help=estimator-editor)
- [Learned kits](?help=estimator-learned-kits)
- [Equipment types](?help=estimator-settings-types)
`,De=`---
keys:
  - estimator/settings/connections
title: Field connection parts
chain: Estimator, Settings, Field connection parts
tool: estimator
views:
  - estimating_admin
ask: an estimating admin
reviewed: v3.104
sources:
  - modules/estimator/MODULE.json
---
# Field connection parts

A field connection is what a point is wired to on site: a duct temperature sensor, a valve actuator, a relay in the
panel. This table says which part each field connection gives a point, for each brand. Picking a field connection on a
point, adding an equipment type and changing an estimate's brands all take their parts from here. Only an estimating
admin changes it, in the Estimator's **Settings** under **Field connection parts**: the summary line counts the cells by
status, and **Open** shows the whole table.

## The table

There are three groups: **Sensors** (a column for each sensor brand), **Valves and actuators** (a column for each valve
brand) and **Panel and other** (one part, whatever the brand). The connection's name stays on the left and its buttons
on the right while the brand columns scroll. Each cell shows its part or parts, the cost per point and a status:

- **Mapped**: a person confirmed the part.
- **Unconfirmed**: a part from the price books nobody has confirmed yet. A point still gets it.
- **P.O.A.**: the part is right but the price book has no price for it.
- **Unmatched**: no part is chosen. A sensor or valve point gets a placeholder with no price; a panel point gets none.
- **No part**: nothing is needed, on purpose (a sensor the site already has, for example).
- **Same as** a brand: the cell uses that brand's cell and follows it when it changes.

A **book price changed** mark means the price book now holds another price for the part. Use the filter box (a name,
a part or a SKU), the status chips, **Unmatched only** and **Show retired** to narrow the list. On a phone the table is a
read-only list: editing needs a tablet or a desktop.

## Sizes

A valve, damper actuator, DOL starter or thermal meter connection has a size table as well as its cell: the cell gives
a point its default part, and the table lists the sizes the Size panel may pick from. Such a row shows a link,
**Sizes (n)**, that opens the **Sizes** tab on its table; the tab sits beside this table. A size table never changes a
cell, and changing a cell never changes a size table ([Size tables](?help=estimator-settings-sizes)).

## Fixing a part

Click a cell (or move to it with the arrow keys and press Enter) to open its panel beside the table. Add a part from
the price books with the same picker as the Points tab, set how many each point takes, or remove one.
**Confirm as it is** marks an unconfirmed cell mapped. **Clear** makes it unmatched, **No part needed** says nothing is
needed, **Same as** links it to another brand, and **Update to the book price** takes the current price. Nothing here
types a price: every part comes from a price book. The panel says how many equipment types use the connection; for a panel or other
connection, a type that holds its own fixed part does not follow the table.

## Adding, renaming and retiring

- **New connection** asks for a name and a kind (sensor, valve, panel or none), then a cell for each column. The name
  is checked against every name ever used, retired and former names included.
- **Rename** gives a connection a new name. Estimates and equipment types that use it show the new name at once and
  nothing priced changes. A name once used stays with that connection: no other connection can take it.
- **Retire** takes a connection out of the pickers. Estimates and types that use it keep their parts and still price,
  and the point shows it as retired. **Restore** brings it back. Nothing is ever deleted.

## Changing the kind

**Change kind** moves a connection to another kind, for example a room sensor filed under none that should follow the
sensor brands. The panel shows the cells the connection will have before you stage it, and you can change any of them.
From panel or none to sensor, the Dwyer column takes the old part and the other brands are the same as Dwyer; from
sensor to panel or none, the one part is the Dwyer part. To or from a valve nothing carries over: fix each cell. It is
saved like any other change, with a note, and the panel lists the equipment types that use the connection.

Nothing priced moves: a point keeps the parts it has. From then on a new pick, a kit and a brand change read the
connection under its new kind, so a brand change now lists its points in the preview.

## Saving and history

Your changes wait in a bar at the foot. **Review and save** lists each change in words with a note box; **Discard**
drops them. A save lands whole or not at all. If another admin, or Claude, saved since you opened the table, your save
is refused and the table reloads, keeping the changes that still apply and listing the ones that do not: save again.

**History** lists every save, newest first: who, when, from the screen or from Claude, the note and the rows it
touched. Open one to see each cell before and after. A row's **History** lists its versions and its former names.

## Priced estimates do not move

An estimate keeps its own copy of every part with its price, so a change here never moves an estimate already priced,
sent or handed over. The next pick, kit or brand change uses the table as it then stands, and a brand change still
shows its preview first. An estimate already open keeps the table it loaded until it is opened again.

## Asking Claude

Anyone with the Estimator can ask Claude to read the table: the unmatched cells, or one connection in full with its
history. An estimating admin can ask Claude to change it. Claude first shows every change it would make and saves
nothing; it saves only after your yes, with a note saying why, and is refused if the table changed in between. The
assistant behind **Ask** reads the table but does not change it.

## Related

- [Estimator settings](?help=estimator-settings)
- [Equipment types](?help=estimator-settings-types)
- [Size tables](?help=estimator-settings-sizes)
- [Using Claude with SyncOS](?help=shell-claude)
`,Ne=`---
keys:
title: Size tables
chain: Estimator, Settings, Field connection parts, Sizes
tool: estimator
views:
  - estimating_admin
ask: an estimating admin
reviewed: v3.104
sources:
  - modules/estimator/MODULE.json
---
# Size tables

A size table lists the sizes the Estimator may pick for one kind of field connection: each size, its parts by part
number and price book, and how it stands. The Size panel on a point reads these tables ([Sizing a point](?help=estimator-points-sizing)).
Only an estimating admin changes them, in the Estimator's **Settings**, **Field connection parts**, on the **Sizes**
tab; a sizeable connection's row there has a **Sizes** link that opens its table. If the Estimator was open before this
release, reload the page.

## The tables

There are six: control valves 2-way, control valves 3-way, damper actuators modulating, damper actuators on-off, DOL
starters and thermal meters. Each names the field connections it serves (its members) and the brands it holds, each
switched on or off for the Estimator. A brand that is off stays in the table but the Size panel does not offer it.
Belimo, Schneider and Siemens are on for valves and dampers; DOL starters are NHP and thermal meters Dwyer.

Pick a table, then a brand. The rows are its sizes in order of type and size, with the series, the signal, the parts
and how many of each, the live set cost from the price books, the standing (unconfirmed or assumed), whether it is the
DN default, what else is available and where the size came from. Filter by text, by type, **Unpriced only** and
**Show retired**.

## Changing a table

- **Parts**: fix a size's parts from the price books with the same panel as the Parts tab. Nothing here types a price:
  a size holds part numbers and the book they come from, and its price is always read live.
- **Confirm the pairing** once the supplier confirms the body and actuator together: the size stops showing
  unconfirmed or assumed, and its note stays.
- **Make the DN default**: the size the panel picks for a pipe size when the valve is chosen by DN. One per brand,
  type and DN.
- **Retire** a size to stop it being picked, and **Restore** it. Nothing is ever deleted.
- The table's rule numbers, and **Turn ON** or **Turn OFF** for a brand.

Changes wait at the foot like the Parts tab: **Review and save** lists each in words with a note box, a save lands
whole or not at all, and it is refused if someone else saved since you opened the tab. **History** lists every save
with who, when, from the screen or from Claude, and the note.

Adding sizes in bulk, adding a table and changing a table's members are not on the screen: ask Claude, below.

## Prices and the marks

A new price list is loaded into the price books as before, with no release; the sizes take its prices at once. A
size whose part is not in its book shows P.O.A.; a book a year old or more, or with no date, makes the pick budget
only. [Sizing a point](?help=estimator-points-sizing) says what each mark means. Estimates already sized do not move
when a table changes: the next Apply uses the table as it then stands. A new price reaches a sized point only when the
estimate is repriced, as for any other part.

## Asking Claude

Anyone with the Estimator can ask Claude, or the assistant behind **Ask**, to read the size tables: the unpriced
sizes, a table's history, or the pick for a given size. An estimating admin can ask Claude, through the connector, to
change them. Claude first shows every change it would make and saves nothing; it saves only after your yes, with a
note saying why, and is refused if the tables changed in between. The assistant behind **Ask** does not change them.

## Related

- [Field connection parts](?help=estimator-settings-connections)
- [Sizing a point](?help=estimator-points-sizing)
- [Using Claude with SyncOS](?help=shell-claude)
`,Be=`---
keys:
  - estimator/settings/types
title: Equipment types
chain: Estimator, Settings, Equipment types
tool: estimator
views:
  - estimating_admin
ask: an estimating admin
reviewed: v3.104
sources:
  - modules/estimator/MODULE.json
---
# Equipment types

An equipment type is a standard piece of plant or a device (a chiller, an AHU, a VAV box) with its points, their wiring
and parts, its labour application, its HLI gateway, its control default and its electrical defaults. When you add a type
to an estimate, its points are copied into the estimate. Only an estimating admin edits the types, in the Estimator's
**Settings**, under **Equipment types**; everyone else keeps editing the points inside their own estimates.

## The list

The list shows every type with its code, name, group, application, points, version and status; point at the version
to see who updated it last and when. The row's buttons stay in view on the right while the other columns scroll. Type
in the filter box to narrow it. Retired types are listed last, under **Retired**. On a phone the list is read-only:
open the Estimator on a tablet or a desktop to edit.

- **New type** starts a blank type. The code is yours to choose (capital letters, digits and hyphens) and is for ever.
- **Duplicate** makes a new type from an existing one ("make a new one from Chiller"): every point, option group and
  electrical default is copied, and you give it a new code.
- **Edit** opens the type in its own page, with **Back to Settings** at the top.
- **Retire** takes a type out of the pickers and Claude's search; **Restore** brings it back. A type is never deleted:
  estimates that use it are unchanged.

## Editing a type

The editor reads top to bottom: **Identity**, **Labour and HLI** (the application comes from the BMS norms: use
**Add an application in BMS norms** for a new one), **Control default**, **Electrical defaults**
(**Copy built-in defaults into this type** fills them from the standard values), **Option groups**, **Points**, the
**Labour preview** (the hours and material the type would add at a quantity of one, worked out as you edit, never
saved) and **History**.

Each point's parts are either **By brand**, taken from the estimate's brands when the type is added, or fixed parts you
choose with **Fix parts...** from the price books; **Back to by-brand** clears the fixed parts. A by-brand point, a
panel or relay point included, takes its part from the
[Field connection parts](?help=estimator-settings-connections) table when the type is added, so a fix there reaches new
kits; fixed parts never follow the table. A point on a retired field connection is listed as a warning, not a problem:
the type still saves, and the point's picker shows the connection as retired. Fixed parts show as the
estimate's Points grid shows them, one slim line each, with the swap and remove buttons appearing when you point at the
row (always on a touch screen) and **+** to add another.

Write a one-line **Note** saying what changed and **Save**. Save waits while a problem is listed. If another admin saved
the type since you opened it, your save is refused and the type reloads: make your change again.

## Versions

Every save is a new numbered version, kept for good with who saved it, when and the note. A retire or a restore is a
version too, with the note "retired" or "restored", so if a colleague retires a type while you have it open, your save is
refused and the type reloads. **History** lists them, and **Open read-only** shows an earlier one.

An estimate keeps the points it was built with, so a sent price never moves. The Points tab names the type and its
version, for example "Type CHILLER-AIR-01 v2", and adds "(the standard type is now v3)" when the type has moved on since.
New equipment added after a change takes the new version.

## Schedule words

**Schedule words**, beside Equipment types, lists the wordings from equipment schedules that SyncOS remembers for the
whole company ([Importing an equipment schedule](?help=estimator-schedule-import)). Each shows a sample wording, what it
points at (a type's code and name, or a kit's name with a **kit** badge), its status, how often it was confirmed, how
often an import kept it against a different pick, and who changed it last and when. The ones kept against most often
come first; type in the search box to find one. A wording whose kit has gone is flagged "kit no longer in the library"
(or "type retired" for a type), and its rows import as Unmatched until it is pointed somewhere else.

An estimating admin can point a wording at another type or at a kit in a shared folder, retire it, restore it, or add
one by hand. A wording that already matches a type's code or name exactly needs no entry and is refused. If someone
changed the wording since you opened it, your save is refused and the list reloads.

Below the wordings are the saved column layouts: the columns an import used for each spreadsheet layout, so the next
sheet laid out the same way picks them up. An estimating admin can **Delete** one. Estimators who are not estimating
admins see this section read-only under the note that Settings are an estimating admin's.

## Related

- [Estimator settings](?help=estimator-settings)
- [Library, materials and labour norms](?help=estimator-library)
`,Fe=`---
keys:
  - estimator/settings
  - estimator/file
title: Estimator settings and restricted estimates
chain: Estimator, Settings
tool: estimator
views:
  - estimating
ask: a group admin
reviewed: v3.104
sources:
  - modules/estimator/MODULE.json
---
# Estimator settings and restricted estimates

## Settings (estimating admins)

The Settings tab is for an estimating admin; anyone else sees a note to ask one. A change applies to new estimates and
to Re-price; an estimate already open keeps its own copies.

- **Commercial defaults**: the markups, risk, warranty, contingency, escalation, overhead, GST and adjustment factors
  a new estimate starts with, and **PM % of office hours**. Type percentages as percent. Then
  **Save commercial defaults**.
- **Rate classes**: each labour class with its cost rate per hour, adjustment factor, status and activity. **Save** or
  **Delete** each row; **Add a rate class** for a new one. A seeded class cannot be deleted.
- **BMS norms**: the hours and material per point, as three tables: **Applications** (one row each, with its
  engineering, graphics, commissioning and installation values, a status and **Retired**), the **Constants**, and the
  **Wiring** types. **Add application** and **Add wiring type** add a row; a new row can be removed until it is saved.
  **Save norms** saves every change at once, and refuses while a problem is listed above the tables.
- **Equipment types**: the standard types the equipment picker offers (a chiller, an AHU, a VAV). **New type**,
  **Duplicate**, **Edit**, **Retire** and **Restore**; every save is a version. See
  [Equipment types](?help=estimator-settings-types).
- **Field connection parts**: the part each field connection gives a point, for each brand. A summary line, then
  **Open** for the whole table: fix a part, add, rename and retire a connection; every save is kept. See
  [Field connection parts](?help=estimator-settings-connections). Its **Sizes** tab holds the valve, actuator, starter
  and meter sizes; see [Size tables](?help=estimator-settings-sizes).
- **Labour norms**: when they were last imported, by whom, and how many items. Read-only: the norms are loaded
  centrally.

A saved application or wiring type is never deleted, because estimates use it: **Retire** marks it retired (a retired
wiring type is hidden from the pickers) and whatever uses it keeps pricing at it; **Restore** brings it back. Renaming a
saved one retires it and adds a new row with the new name and the same values. **Advanced: edit as JSON** shows the
whole table as text, and **Save JSON** replaces the whole table with it. An estimate keeps its own copy of the norms in
its Summary, where **Reset all to library** brings these values in. If another admin saved the settings since you opened
them, your save is refused and the settings reload: make your change again.

## Restricted estimates

A restricted estimate is never saved to the server: you tick **Restricted** when you start it, for a job that must not
be stored centrally, and the flag cannot be cleared later. It opens on its own screen with a red **Restricted** chip
and a banner, and the header's save line says **File only**. **Export** is the only way to keep it, so export before you
close it. Importing a restricted file with **Import file** opens it the same way. If the browser closes first, the
Estimates list offers the copy it kept: **Open it** or **Discard**.

## Related

- [The Estimates list](?help=estimator)
- [Equipment types](?help=estimator-settings-types)
- [Field connection parts](?help=estimator-settings-connections)
`,qe=`---
keys:
  - estimator
title: Estimates
chain: Estimator, Estimates
tool: estimator
views:
  - estimating
ask: a group admin
reviewed: v3.104
sources:
  - modules/estimator/MODULE.json
---
# The Estimator

The Estimator prices Mech-Elec and BMS work from a library of kits (assemblies of materials and labour). You build an
estimate as a tree, drag kits into it, and the tool rolls the quantities, hours and prices up through the tree the way the
Full Estimate workbook did. Every estimate lives on the server, so anyone with the Estimating view in your branch can open
it. Your edits save into the estimate's current revision; a new revision is made only when you ask for one (see Revisions
below).

## The Estimates list

This is the home screen. Each row is one estimate: its name, the current revision number, when it was last saved, and a
flag when the price books have moved since it was priced (see Re-price below). Open an estimate with its name link or its
**Open** button; clicking elsewhere on the row does not open it. The
tabs across the top take you to the Library, Materials, Labour norms, Hand-overs and, for an estimating admin, Settings.
The Help link in the Estimator's own header opens the how-to guide in a new tab; the ? beside What's new opens these
pages.

## Starting an estimate

**New estimate** asks you first for the BMS platform and the sensor and valve brands, because the kits and the controller
sizing depend on them; you can change brands later from the job's Node info, which previews the swap and applies it as a
new revision. **Open file** opens an estimate file exported from this tool (a .sba-est.json file). An estimate that
already exists on the server is offered as a separate copy, so a file from a colleague never overwrites theirs.

## Revisions

Edits save into the current revision as you work. A new revision comes only from four places: **New revision** in the
Revisions panel, **Re-price**, **Change brands** and an import. The list shows the current one. Inside an estimate,
**Revisions...** opens the Revisions panel, which lists every revision and lets you open an older one, read-only; it does
not compare revisions and cannot make an older one current. A revision that was sent to the tracker is frozen and cannot be edited; make a new revision
instead.

## The stale-price flag

Price books have editions. When a book has a newer edition than the one an estimate was priced with, the estimate shows a
stale flag. Open it and choose **Re-price** to see, row by row, what would change at today's prices, and apply it as a new
revision. Nothing changes until you apply it.

## Who can do what

Anyone with the Estimating view can open and read every estimate in their branch; editors and admins can change drafts
and issued estimates, and a revision already sent to the tracker is never changed. An editor can also hand an open
estimate to Claude to edit through the connector (see [The estimate editor](?help=estimator-editor)). The Settings tab,
where the commercial defaults, rate classes, BMS norms and labour norms are maintained, is for an estimating admin. A
restricted estimate (opened as a file, never saved to the server) is for the rare job that must not be on the shared
server; it says so at the top.

## Related

- [The estimate editor](?help=estimator-editor)
- [Library, materials and labour norms](?help=estimator-library)
- [A job from an estimate](?help=tracker-import-estimate)
`,Ue=`---
keys:
  - home
title: Home
chain: Home
tool: home
views:
ask: a group admin
reviewed: v3.87
sources:
  - src/modules/home/index.js
  - src/modules/home/layout.js
  - src/modules/home/gallery.js
  - src/modules/crm/widgets.js
---
# Home

The Home is your day at a glance: "Your day" with your first name and today's date, then a set of cards (widgets) from
the tools you have. Everyone can open it; it is first in the rail.

## Whose widgets you see

Each tool can add widgets, and you see only those from tools your views open. With the CRM view you start with these
four:

- **My activities today**: how many of your activities are past their due date and how many are due today, then the
  next few due today. **Go to Activities** opens the full list.
- **My pipeline value by stage**: your open deals by stage. Click a stage to open those deals in the List, or press
  **Open my pipeline**.
- **Deals going stale**: your deals that have not moved recently. **Open in the List** shows them all.
- **Won this month**: deals won this month, with last month beside it. **Open in the List** shows them.

Then the two sales cards, **Quotes sent** and **Conversion** (below). Without a tool that adds widgets, the Home says
"Nothing to show yet: the tools you have do not add widgets".

## Arranging your Home

Your Home is yours to arrange, and it follows you to any computer you sign in on. Press **Customise** at the top right.
Each card then shows:

- **Move earlier** and **Move later**, to change its place.
- Its sizes (**S**, **M**, **L**, only the sizes that card can take), to make it smaller or larger.
- **Remove**, to take it off your Home.

**Add a card** lists every card you can have that is not on your Home, under headings such as Sales metrics, each with a
line saying what it shows; choose one and it goes at the end. **Reset to default** puts your Home back to the standard
layout, and each card back to its usual period. Press **Done** when you have finished.

A panel you pin from Reports with **Pin to Home** appears here as a card too, with that report's figures as your own
access allows (a Home holds up to 20 report panels); remove it like any other card.

Every change is saved as you make it. If a save fails, the Home says so and puts the cards back as they were saved.
When an admin shares a new card with everyone it is added to the end of your Home; if a card is deleted or no longer
shared with you, it drops off.

## Quotes sent and Conversion

**Quotes sent** shows how many quotes went out in the period, their total value and their weighted value. A deal counts
as quoted once, the first time it reaches Proposal Made or a later stage; Budget Pricing counts, On Hold does not. Value
and weighted value are at today's figures, so they move as deals are won and lost.

**Conversion** shows the win rate by number and by value (won, out of won and lost, by the closed date: the same sum as
the Win/loss report), with and without deals tagged **Strategic bid**.

On each card, pick the period: this financial year so far, the last 3, 6 or 12 months, or your own dates. The card
remembers your choice. You see your own figures; admins can switch a card to everyone, a branch, a business unit or a
person, and choose how it is broken down. Admins can define more cards in the CRM's Metrics tab and share them; you add
a shared card from **Add a card**.

## When something changes

If a group admin gives you a new view or takes one away, the Home redraws with the right widgets. A card that says it
could not load does not stop the others; reload the page to try again.

## Related

- [The CRM](?help=crm)
- [Metrics](?help=crm-metrics)
- [Getting around](?help=shell-frame)
`,ze=`---
keys:
  - reports/graph
title: Connections
chain: Reports
tool: reports
views:
ask: a group admin
reviewed: v3.98
sources:
  - src/modules/reports/connections.js
  - src/modules/charts/graph.js
  - supabase/functions/mcp/tools/report/graph.ts
  - src/modules/tracker/router.js
---
# Connections

Connections shows how clients, contacts, deals, estimates, jobs, staff, named people and suppliers link up. Open it from
**Connections** on My reports. It shows names and links only, never a figure, and only what your own access lets you see.

## Finding a start

Type at least 2 characters in **Find a client, deal, job, person or supplier**. **Kind** narrows the search to one kind
of item. The first 20 matches are listed; type more to narrow it. Choose one to make it the start.

## Exploring

The start is drawn with everything linked to it. Click an item, or press Enter on it, to **Recentre** on it; the
**Trail** keeps the items you have been through, and **Clear** starts again. **Show what connects** adds an item's own
links to what is already drawn. A dashed line is a link matched by name or taken as typed, and its title says so.

**Link kinds** asks only for the kinds of link you turn on, such as Deals, Jobs, Suppliers or People. **Show** only hides
what is drawn and listed. **Layout** offers **Layers** or **Spread**. **List** shows the same links as tables, one row a
link, with the same buttons.

## Details

Choose an item to see its **Details**. **Open** goes to the item's own screen for a deal, a client, a contact or an
estimate. For a job, if you have the Invoicing view, it opens the job's window in the Budget Tracker's Invoicing
schedule, on the job's own branch when you see both; if your access does not show the job, or it no longer exists, the
schedule says so and opens nothing. A supplier, a staff member and a named person have no **Open**. **Report on this** starts a new
report filtered on the item: from a client, its won, lost and delivered work; from a supplier, its cost by job; from a
person, their hours by job. If SyncOS cannot tell which person to use, the report opens with no person filter and asks
you to pick one. It is not offered while viewing as someone else.

## The lists

Under **Lists**, a client offers **People who worked on jobs for this client** and
**Suppliers used on jobs for this client**; a person offers **Clients of jobs this person worked on or managed**; a
supplier offers **Clients of jobs this supplier was used on**. Each row shows up to three jobs it came through; click
one to recentre on it. A list shows up to 500 rows and has no figures: use **Report on this** for those.

## What you can see

Only what your access shows, so two people can see different links from the same start. Supplier names are as typed in
Ascora, so one supplier can appear under two spellings; search for each. If your access covers job materials and hours
but not invoicing, you may see suppliers and named people with no links.

**People and supplier links last rebuilt** says when the nightly rebuild last ran. Deal, client and contact links are
read live.

## Limits and the keyboard

At most 150 items and 400 links are held at once, and 200 links from one item; past that Connections says so. The
drawing is one stop in the Tab order. The arrow keys go from item to item in the List view's order, Home and End go to
the first and last, Enter recentres, Space opens the details and Escape goes back to the search box.

A saved report that filters on a named person who is later removed keeps the filter but finds no hours: those hours are under Unmatched Ascora user.

**Connections through Claude.** If you have [connected Claude](?help=shell-claude), it can use two read-only tools:
**Find in Connections** lists up to 20 items whose names hold your words, and **What connects to this** lists one
item's links, one step, up to 200 at a time. Each answer carries only what this screen shows you: each item's kind, its
name and an id (a staff member's id is not their email), the link kinds and when people and supplier links were last
rebuilt. The lists above are not offered, and Ask in SyncOS does not have these tools. Names of staff, named field
staff, contacts and suppliers you can see are then in that Claude session and its record, so please do not use them in
a session whose record is kept.

## Printing

**Print** prints the List view's tables, never the drawing: the links you have now, less what **Show** hides, on A4
pages headed with your name and the date. Printing counts as an export, so it needs the right to download or print
reports and is recorded, once for each kind of data in the tables; without that right nothing prints and SyncOS says
so. It is not offered for a two-step list, and does nothing while viewing as someone else. Your browser's own print
command still gives a blank page here: use **Print**.

## Related

- [Reports](?help=reports)
- [Data](?help=settings-data)

## Supplier spellings tidied

A System admin can merge two spellings of one supplier, or hide an entry that is not a supplier, in
[Data](?help=settings-data) under **Supplier names**. A merged spelling then shows as the supplier it was merged into,
with all its jobs, and a hidden one is not shown at all. **Report on this** from a supplier then covers every spelling
merged into it. Changes show after the next rebuild, and they change Connections only, never reports or the data.
`,He=`---
keys:
  - reports
title: Reports
chain: Reports
tool: reports
views:
ask: a group admin
reviewed: v3.103
sources:
  - src/modules/reports/*.js
  - src/modules/charts/*.js
---
# Reports

Reports lets you build your own reports and dashboards from the figures already in SyncOS: jobs, quotes, deals, hours
and more. You choose what to show, how to break it down and how it looks, then save it, share it, print it or pin it
to your Home. Everything you see is worked out from your own access, so a report never shows you a figure you could
not already see elsewhere.

## My reports

Reports opens on **My reports**: the reports you saved and the reports other people have shared with you. Each one
says **Not shared** or **Shared with** and who. Click a report to open it, or start a new one.

## Building a report

A report is a page of one or more panels. Each panel has five choices:

- **Figures**: what to count or add up, such as the number of jobs, the amount invoiced or the hours worked.
- **Break down by**: up to two ways to split the figures, such as branch, month or salesperson.
- **Only include**: narrow it down, for example one branch or one client.
- **Period**: the dates the figures cover.
- **Show as**: a table, a pivot, a chart or a single number.

When a panel is broken down by job, or lists jobs, each job shows its name beside its number. You still filter on the
job number.

In **Only include**, pick the value from a list where there is one: a branch, a business unit, a client, a stage or a
salesperson, for example. **is one of** lets you pick several. A yes or no field offers **Yes** and **No**, and a date
field a date picker. A reference, a name, a job number or a tag is typed. If the list cannot be read, or has more than
2000 values, the box asks you to type the value instead; **Try the list again** asks for a list that could not be read
once more. **is one of** takes up to 200 values. A value saved earlier that is no longer in the list is kept and shown
as it was saved.

**Period** starts on **All dates**. Besides the financial year and the rolling months, you can pick **Month to date**,
**Last month**, **Week to date** or **Last week**; a week runs Monday to Sunday. **Job months** and **General time**
are kept by whole months, so they do not offer the two week periods. Choose **Custom dates** to pick a
**From** and a **To** date of your own, up to five years apart; the panel says so if the dates are the wrong way round
or too far apart. If your reports show deals by team, the two week periods are not available to you there (pick month
or longer), and a custom period there is whole months, from the first of a month to the last. Jobs are read for all
dates, so a jobs panel always shows All dates. The page has a **Period** of its own: left on **Each panel's own**, each
panel keeps its period; set, it applies to every panel that can take it, and those panels say "The page's period
applies".

A panel can use at most 12 filters, counting the page's own. A chart's figures must share one unit: figures in
different units, such as dollars and a count, are shown as a table, each in its own format. When a report has more
groups than a panel can show, the panel shows the first ones and says so, and a downloaded file of it ends with a line
saying so. Narrow the report to see the rest.

Under a table or chart, **See the records** lists the records behind a figure. On a chart you can also click a bar,
slice or point, or press Enter on it, to list its records. A list that shows cost figures asks first, because each
record you see is recorded in your name.

Some cells may read **withheld** or **fewer than 3**. That means part of the figure comes from records your access
does not open, or a group is too small to show on its own. Where a total cannot be shown, the panel says "Totals are
not shown for this report." If a period has nothing in it, the panel says "No records for this period".

## Connections

**Connections**, on My reports, shows how clients, deals, jobs, people and suppliers link up, with no figures. Its
List view can be printed, which is recorded like any export. See [Connections](?help=reports-graph).

## Saving and earlier versions

Press Save to keep your report. Every save keeps the one before, so you can go back to an earlier version.
**Duplicate** makes a copy you can change without touching the original.

## Sharing

**Share** lets you choose who else this report appears for: a person, a team, a branch or everyone. They see figures as
their own access allows, never yours. The title, description and notes are your words and are shown to everyone you
share with. Branch managers, finance staff and the leadership team can share to start with; ask a group admin if you
need to.

## Pin to Home, print and download

**Pin to Home** puts a panel on your Home as a card. A Home holds up to 20 report panels. If a pinned card later says
"This panel can no longer be shown here", open the report to see why.

**Print** prints the report, or saves it as a PDF from your browser's print box. Printing a list of records is recorded
in your name. **Download CSV** saves a panel's figures as a spreadsheet file.

## Deleting a report

Deleting a report moves it out of My reports. It can be restored for 30 days, after which it is gone. When someone
leaves the company, their reports pass to a new owner after a week.

**Give to** hands a report you own to someone else who has reports. You can keep up to 200 reports. A report someone
gives you does not count towards your 200 until you save a change to it. A filter the new owner cannot see is left out
when they first save.

## Related

- [Connections](?help=reports-graph)
- [Home](?help=home)
- [Pivot and Graph in the CRM](?help=crm-pivot)
`,Ye=`---
keys:
  - settings/data
title: Data
chain: Settings, Data
tool: settings
views:
ask: a holder of the manage right
reviewed: v3.98
sources:
  - src/modules/settings/index.js
  - src/modules/settings/data/*
---
# Data

The Data tab shows how well SyncOS can join up each job's records for reports: the tracker job, the CRM deal that won
it, the estimate it was priced from and its job in Ascora. Each job's set of records is its **job links**. Where SyncOS
cannot be sure that two records belong together, or finds one with nothing to join to, it lists them under
**Job link issues**. Only people whose seats give them the **manage** right see the tab's figures. (Linking a won deal
to its Ascora quote is done on [Links to check](?help=crm-links) in the CRM, not here.)

Reports, and Claude's report answers, follow the job links: a job with no linked deal shows no deal value, so fixing a
job link issue makes the next reports right. Nothing on this tab changes a record: each fix is made on its own screen.

If your access comes only from what you had before the permission sets (the carry-over), the tab says "Reports use
your seats. None of your seats gives the manage right, so the Data panel is empty." Reports use seats only; ask for a
seat in [Permissions](?help=settings-permissions).

## The counts

At the top: how many jobs are in the list of job links, when the last good build was, and four counts:
**Jobs in the tracker**, **Linked to a CRM deal**, **Linked to an estimate** and **Linked to an Ascora job**.

The job links are rebuilt every night. **Refresh job links** rebuilds them at once, for example after you have fixed a
few job link issues; it can run once a minute, and it is off while you are viewing SyncOS as another person. Won Ascora
quotes are matched to their jobs each night: Refresh does not match them again.

The nightly Ascora run also adds a new Ascora section on a job already in the invoicing schedule, marked Check
forecast, and posts what it added in the Alerts space ([the job window](?help=tracker-job)).

A rebuild that finds more than 5 percent fewer jobs, or fewer of any one count, than the last good build is not
applied: the last good job links are kept and the rebuild shows as **Not applied: too big a drop**, so a bad night in
another system cannot quietly empty the reports. If the drop is expected (several duplicate jobs merged, say), ask the
system administrator to accept it.

**Recent rebuilds** lists the last ten: when each ran, how it was started (**Nightly**, **Refresh button**,
**Release** or **System administrator**), what came of it and how many jobs it linked. It never names who pressed the
button.

## Job link issues

First a table of every kind with **What to check** and **How many**, then the issues themselves, which you can narrow
to one kind. Each line gives what to check and the reason where there is one, the company, the job number, the tracker
job, the CRM deal, the estimate and, under **Ascora**, the Ascora job (Job J...) and or the Ascora quote (Quote Q...).
You see a line only when you can open every record it names; otherwise only the counts by kind. The kinds, and where
each is fixed:

- **Won deal with no job**: a won deal is not linked to a job. The deal has no job number and is not linked to a job;
  or the job number is not in the tracker; or the deal has no Ascora quote or job number: link it on Links to check in
  the CRM. Give the deal its job number in the CRM, or add the job to the tracker.
- **Won Ascora quote with no job**: a quote won in Ascora since 1 July 2026 that SyncOS cannot match to the job it
  became: more than one Ascora job could have come from this quote, or no Ascora job was found for this quote; or the
  quote now points to a different Ascora job and the first link is kept. Check the quote and its job in Ascora.
- **Job with no CRM deal**: a live tracker job that no deal names. Set the job number on its deal in the CRM.
- **Job not found in Ascora**: no Ascora job has the number in the job's company. Check the number in Ascora.
- **Ascora job not in the tracker**: a recent Ascora job that is neither in the tracker nor on a won deal.
- **Deal linked to two jobs**: a follow-on deal with no job number of its own is linked to two jobs. Give it its own
  number.
- **Job numbers disagree**: the deal names another Ascora job, or the estimate another job number or tracker job, or
  the deal's Ascora quote and Ascora job number lead to different jobs. The deal's job number is the one used; correct
  the other.
- **Estimate not clear**: the accepted estimate no longer exists, more than one estimate has the job number, or the
  chosen revision is missing. Accept the right estimate on the deal, or archive the old one.
- **Two tracker jobs with one number**: two tracker jobs read as the same number. Neither is linked until one is
  renumbered.
- **Ascora number in both companies**: ACT and NSW each have an Ascora job with the number.
- **Deal and job in different companies**: the deal's company is not the job's.
- **Customer not found in the CRM**: the job has no customer, or no CRM company has its name. Add the name to the
  company in the CRM.
- **Customer matches several CRM companies**: the name fits more than one company.
- **Ascora customer numbers disagree**: links people confirmed would give a CRM company two Ascora customer numbers in
  one branch (ACT or NSW), or a number another company already has. Nothing is overwritten; check the company's Ascora customer number in the CRM.
- **Job with no business unit**: the job's type has no business unit, so reports show it as unassigned.
- **PM name not matched to a person**: the job has no PM, or no person in Permissions has the PM's name.

After a fix, refresh (or wait for the night) and the line goes.

## Labour feed

The Labour feed block shows each night's read of Ascora timesheets: hours on jobs by entry, and general time as one
total per branch and month. A System admin with Edit on users links each Ascora user to a member, or to a named
person. A named person is someone with no sign-in, such as field staff: their hours show under their name in reports,
and they cannot open SyncOS or see anything. Names are typed or pasted here, in Latin letters; SyncOS never reads a
name from Ascora. A suggestion is only a name match: tick the ones you have checked, then Confirm ticked. The paste
box takes one line per person (Ascora user id, name). Both show a preview before anything is saved; its name check is
advice, and a name you changed to tell two people apart will not match. Until a user is linked, their hours count
under Unmatched Ascora user. If Ascora's name for a user changes, their hours go back under Unmatched Ascora user
until you link them again.
When that happens, the Ascora users block lists those Ascora users and offers Preview linking them again; check the preview, then Apply.
Retire a named person who has left: their hours keep the name. Remove erases the name from SyncOS's live data, and
those hours go back under Unmatched Ascora user; backups keep the name until they age out. People who can read both
general time and hours by person and day can often tell which named person was away on a given day. View as cannot
show what a member with no seat sees of their own hours.
Previews are kept for 30 days, then deleted; the record of each link made or removed is kept.

## Saved reports

Below the job links, **Saved reports** counts the reports people have saved in [Reports](?help=reports): **Reports**,
**Shared**, **Not shared**, **Deleted, still restorable** and **Waiting for a new owner**, with one line for each person
who has left and still owns reports, by the first part of their e-mail address. A leaver's reports move to the person
they reported to after seven nights; a line stays here while nobody can take them. Counts only: nobody can open another
person's report from here, and each look at this panel is recorded in your name. It is not shown while you are viewing
SyncOS as another person.

## Supplier names

System admins (the **manage** right with Edit on users in their seats) see **Supplier names**, the supplier spellings
that [Connections](?help=reports-graph) found on Ascora material lines, with the jobs each is on. Search narrows the
list. **Merge into...** picks the spelling a second spelling of the same supplier should show as; **Hide** takes an entry
that is not a supplier out of Connections. **Unmerge** and **Unhide** undo them. A spelling that others are merged into
cannot itself be merged or hidden until they are unmerged. Changes take effect after the next rebuild of Connections,
each night or with **Rebuild now** (once a minute); each row says what Connections shows now and what you have chosen.
Only Connections changes: reports, and the records in Ascora and SyncOS, stay as typed. Nobody else sees this block, and
it is not shown while you are viewing SyncOS as another person.

## Related

- [Permissions](?help=settings-permissions)
- [Links to check](?help=crm-links)
- [Using Claude with SyncOS](?help=shell-claude)
- [Reports](?help=reports)
`,Ge=`---
keys:
  - settings/permissions
title: Permissions
chain: Settings, Permissions
tool: settings
views:
ask: a holder of Approve on Users and permissions
reviewed: v3.93
sources:
  - src/modules/settings/index.js
  - src/modules/settings/permissions/*.js
---
# Permissions

Permissions is where who can see and change what in SyncOS is kept, as data you can edit: no release is needed to
change a grant, add a set or move a person. Only people who hold the **manage** right see Settings in the rail.

Each part of SyncOS is switched over to the new rules one area at a time, on the **Areas** tab. An area in **legacy**
mode follows today's rules; an area switched to **enforced** follows the matrix. Everyone keeps the access they have
today through their **carry-over** (everything their role, scope and views allow now) until it is ended, and the Shadow
tab shows what would change for each person, and when.

## Sets, levels, figures and records

A **set** is a standard bundle of access (System admin, Leadership, Finance, Branch or BU manager, Sales, Estimator,
Project manager, Office admin, Staff), or one you add. A person holds one or more sets as **seats**; their access is
everything their seats allow together. Nothing is ever taken away by another set.

Each set gives a **level** on each area: **None** (not seen), **View** (read it), **Edit** (change it) or **Approve**
(the area's sign-off step, such as marking a deal Won or setting a line Invoiced; the Areas tab says what it means for
each area). Rights, such as Export, are simply **Yes** or **No**.

**Figures** come in four tiers: Tier 1 hours, dates, statuses and quantities; Tier 2 sell prices, quote values, revenue
and claims; Tier 3 cost, margin, markup and budgets of cost; Tier 4 pay. A set holds each tier as **No**, **Own only**
(on their own records) or **Yes**. A figure someone may not see shows as "Hidden", never as nought. A tier override
changes one set's tier inside one area only.

**Records**: the company (own or both), the business units (own or all), and which records they view and which they
edit (own, team or all; edit can never be wider than view). Other company and Inter-company jobs give View only.

## Making a change

Click cells in **Sets**, or change a person in **People** or a figure in **Figures**. Changed cells are marked. Write a
reason (it is kept in the change log), press **Preview** to see who gains and who loses, then **Save**.

- **Widening needs Approve.** A change that gives anyone more (a higher level, a tier opened, a wider scope, a seat, a
  carry-over turned back on) applies at once only if you hold Approve on Users and permissions. Otherwise it is sent as a
  **request**, listed at the top of the **Changes** tab, for someone else with Approve to approve or reject. Nobody can
  decide their own request. A change that only narrows access applies when you save.
- Ending a person's carry-over shows its preview first, and the red line on their row lists what they would lose.
- Preview needs the view-as right. Without it, Save still works and tells you what the change did.

## Export, and the Budget and Monthly figures

**Export is a record, not a wall.** Anything a person can see on screen they can copy; no system can stop that. The
Export right controls the export buttons and the files SyncOS builds. Tracker and CRM CSVs are logged first (not the
Monthly Print or the Estimator). In legacy mode a CSV that cannot be logged (no answer in 8 seconds, or over 60 an
hour) is still built; enforced, it is not, and a person without the right gets "Nothing was exported" and no file.

**Budget and Monthly are one shared file today.** Until they are served company by company, a manager of one company
who can open them could fetch the other company's budget lines. The screens show only their own company, but treat
those two areas as group-wide when you give them.

## The other tabs

**Changes** is the full log, before and after side by side; **Cost views** lists who looked at cost detail of a deal or
estimate, readable by Leadership and Finance.

## Switching an area

**Areas** lists each area's mode and what it decides. The nine areas that can be switched today are Users and
permissions, Shared lists, Announce releases, Automations, the Staff list, the assistant, Claude making changes, Export
and the audit log. Manage and view-as have no switch (the matrix always decides them), and "See which permission sets
people hold" follows the Staff list's switch.

Press **Switch to enforced** (you need Approve on Users and permissions). The preview comes first: how many people gain
and lose something, each person's gains and losses in plain words, how many people would still be able to do each thing
afterwards, and any warning. Write a reason. If the switch takes something from anyone, tick the box that says you
understand, then press **Switch**. SyncOS refuses a switch that would leave nobody able to do something.

**Switch back to legacy** is always allowed and is never refused for what it changes; it needs a reason, not the tick.

## The Shadow tab

**Shadow** compares today with the matrix, person by person. A loss in an area that is already enforced **ends today**
if that person's carry-over is ended; any other loss **ends when its area is switched**. The two columns show which is
which, and list the powers lost in plain words. The table of losses by gate shows how many people would still hold each
power without a carry-over, with a warning when only one person or nobody would; SyncOS will not let you take away the
last one. **Used lately** says whether the person actually used the power in the last 90 days, where there is a record.
A flag marks anyone whose seats give more than their members row, or the reverse.

Ending a carry-over takes away only the platform powers listed there. It removes nothing in the tracker, the CRM, the
estimator or the finance tabs: those still follow the person's role, scope and views until their own phases, so a
group admin whose carry-over is ended is still an admin there. To take that away, change their role in Users.

Reports use seats only, never a carry-over: Claude's report answers and the **Data** tab in Settings follow a
person's seats, so someone with no seat sees no reports until they are given one ([Data](?help=settings-data)).

## Related

- [Getting around](?help=shell-frame)
- [Users](?help=shell-users)
- [Data](?help=settings-data)
`,Je=`---
keys:
title: Your account
chain: The platform, Your account
tool: shell
views:
ask: a group admin
reviewed: v3.81
sources:
  - src/shell/header.js
  - src/shell/my-hours.js
  - src/shell/theme.js
  - src/shell/identity.js
---
# Your account

Your chip sits at the end of the header and shows the name you are signed in under.

## VIEW ONLY and ADMIN

A label after your name says what you may do. **VIEW ONLY** means you can read everything your views open but change
nothing. **ADMIN** means you can also manage settings. No label means you are an editor: you can change figures. A
group admin sets your level in [Users](?help=shell-users); if it is wrong, ask one.

## Connected apps and sign out

**connected apps** on the chip lists the apps you have let use the platform as you, such as Claude, and lets you
disconnect one. See [Connected apps](?help=shell-apps). **sign out** ends your session on this browser and returns you
to the sign-in card, which says "You signed out."

## Staff list and shared lists

Once the Staff list area is switched on (see [Permissions](?help=settings-permissions)), **staff list** on the chip
opens a read-only list of your colleagues' names and companies. If you hold the right to see permission sets, it also
shows each person's email, who they report to, their PM name and the permission sets they hold. It is offered only when
it would show more than your own row.

Once the Shared lists area is switched on, **shared lists** on the chip opens the job types, PM list and statuses for
anyone with Edit on shared lists, without the Users panel. See [Lists](?help=shell-users-lists).

## My hours on jobs

My hours on jobs shows your own hours on jobs from Ascora timesheets, by week and job. General time and leave are not shown, and it is not offered in view as.

## Light and dark

The half-filled circle at the end of the header switches between the light and dark themes. The app starts from your
device's own setting each time it opens.

## Signed out somewhere else

If you sign out in another tab, or your sign-in expires, this tab stops and shows a Signed out card with
**Sign in again**. If an edit you had not saved was lost, the card says so. See [Getting started](?help=start).

## Related

- [Getting started](?help=start)
- [Connected apps](?help=shell-apps)
`,Ve=`---
keys:
  - shell/apps
title: Connected apps
chain: The platform, Connected apps
tool: shell
views:
ask: a group admin
reviewed: v3.82a
sources:
  - src/shell/header.js
---
# Connected apps

Connected apps lists the apps you have allowed to use the platform as you, such as Claude. Open it from
**connected apps** on your chip in the header.

## What the list shows

Each row is one app with the date and time you connected it (Sydney time). These apps can use the platform as you, with
your access and nothing more: if you cannot see or change something, neither can they. "No app is connected." means
you have not connected any.

Your saved reports in Reports are not open to a connected app: it can ask for figures as you, but it cannot open,
change or share a report you saved.

## Disconnecting

Press **Disconnect** on the row. The app is cut off within a minute and its sign-in is ended; "Disconnected." confirms
it and the list refreshes. You do not need anyone's help to do this. To use the app again, connect it again from the
app itself.

## Related

- [Using Claude with SyncOS](?help=shell-claude)
- [Your account](?help=shell-account)
`,$e=`---
keys:
  - shell/assistant
title: Asking the assistant
chain: The platform, Asking the assistant
tool: shell
views:
ask: a group admin
reviewed: v3.104
sources:
  - src/shell/assistant.js
  - src/shell/header.js
  - src/shell/users.js
  - src/modules/assistant/index.js
  - src/modules/assistant/lib/card.js
  - supabase/functions/assistant/handler.ts
  - supabase/functions/assistant/llm.ts
  - supabase/functions/assistant/meter.ts
  - supabase/functions/assistant/tools.ts
---
# Asking the assistant

The assistant answers questions about SyncOS in plain words, looks things up for you, and drafts changes for you to
check. Press **Ask** in the header, beside the **?**, and a panel opens on a new conversation. Every signed-in member
has the button while a group admin has the assistant switched on; when it is off, the button is not there. A change of
the switch shows the next time you load the app. On a phone **Ask** is a row of the panel your account button opens, and
the assistant's panel fills the screen.

## What you can ask

- How to do something: "how do I archive a job". It answers from these help pages and names the page it used, as a
  link that opens the page on top of the panel. A link to a screen closes the panel and takes you there.
- About your own data: "which of my jobs have no claim this month", "what stage is this deal at". It reads the tracker,
  the Estimator and the CRM as you can, through your own access.
- For a change: "move this deal to the next stage", "start a new revision of this estimate", "delete the controller
  line on the chiller item". It can draft any change to an estimate that you can make in the editor, and shows it to
  you as a card, every line and item that would change or be removed listed. It never makes the change itself.
- The Monthly tracker: it can read the whole Monthly table, and propose changes to the opening backlog, new orders, the
  revenue forecast and plan, and clearing a typed figure where that is allowed. The rules are the screen's: your role
  and your branch, and a revenue actual is an admin's alone. Nothing saves until you press **Apply** on its card
  ([The Monthly tracker](?help=tracker-monthly)).
- The field connection parts: it can read the table (the part each field connection gives a point, per brand) but
  never changes it; an estimating admin changes it on the screen or through Claude
  ([Field connection parts](?help=estimator-settings-connections)). The size tables are the same: it can read them, or
  work out which valve, actuator, starter or meter suits, but never changes them
  ([Size tables](?help=estimator-settings-sizes)).
- Material cost from Ascora: with the Invoicing view it can read a job's supplier invoices and open orders, a branch's
  jobs largest first, and the stock lines by supplier and month, as the Invoicing screen shows them. It only reads
  them; ACT and NSW are never added together ([Invoicing](?help=tracker-invoicing)).
- Send to tracker: it can check whether an estimate is ready to send and show what the send would write, but never
  sends it. Repricing an estimate or changing its brands is done on the screen or through Claude.
- Feeds and copies from elsewhere: for now, applying a board's feed and copying an item or the circuit map from another
  estimate or an older revision are done on the screen or through the Claude connector, not from a card.
- The library and revisions: saving an item to your library, importing a library, changing your own kits and deleting
  a revision are done through the Claude connector, not from a card.
- The Workshop morning huddle: if you can read it in Workshop, it can read the huddles, their notes and their issues,
  such as "what was raised at yesterday's huddle" or "which huddle issues are still open". It never changes a huddle
  ([The Workshop schedule](?help=tasks-workshop)).

Type in the box at the foot and press Enter, or **Send**. Shift and Enter starts a new line. A message can be up to
4,000 characters. While it works, a line above the box says what it is reading, such as "Reading the tracker", and
**Send** waits until the answer is finished.

## The card, and Apply

When you ask for a change, the assistant shows a card headed Tracker change, Estimate change or CRM change: what would
change (for many CRM changes, each field before and after; a project date that moves with another, such as the
completion after a new start, is listed too) and the time to apply it by, fifteen minutes after it was drawn.
Nothing has changed yet. You can keep asking while a card is open.

- **Apply** makes the change, in your name, through the same checks as the screen. The card says what it promises: a
  tracker change writes exactly what is shown or is refused if anything moved since; an estimate change is refused if
  the estimate was saved since; a change to an existing CRM record is refused if the record changed since. When it is
  refused, the card shows the platform's reason.
- **Discard** drops it. Nothing changes.

The card then reads Applied, Discarded, Expired, Refused or Failed, with the platform's answer under it, and its
buttons go. A card past its time reads Expired: ask again. If a card reads Unknown, the platform did not answer, so it
is not known whether the change was saved. A tracker card then offers **Check**, which asks the tracker again and never
makes the change twice; for any other card, look at the screen before you ask again. Each card you apply or discard,
and each tracker change made from a card, is in the Audit log under your name, marked "via assistant".

## Reading only

Once its areas are switched on (see [Permissions](?help=settings-permissions)), without the right to let Claude make
changes the assistant reads only: no change card, and **Apply** is refused with "your access lets Claude read but not
make changes; make this change on the screen, or ask for the right". The same holds through the connector.

## Your monthly allowance

Each person has a monthly allowance of assistant use, in dollars, set by a group admin. The line at the foot of the
panel shows how much of this month's allowance you have used, against the whole allowance. When it runs out, the
assistant says "You have used this month's assistant allowance", with the amount.
It resets on the first of next month. A group admin can raise it for you. If it runs out part way through an answer,
what it said so far stands and no card is drawn.

## What it never does

- It never makes a change on its own. Only your Apply does.
- It never sees past your access: your level, your branch scope and your views bound it, as they bound you.
- It never acts as anyone but you. It cannot send an email, delete an estimate, a deal or any other record, or change
  who has access, and it does not change the Budget or OPEX figures.
- It does not answer report questions, search Connections or record a deal's Ascora quote and job: ask Claude through
  the connector for those ([Using Claude with SyncOS](?help=shell-claude)), or use [Links to check](?help=crm-links) in
  the CRM.

If an answer looks wrong, check the screen it names. The assistant can be mistaken; the platform's own figures are the
record.

## Your conversations

The panel keeps your conversations. **Back** shows them, newest first (the last twenty), each with its title and
when you last used it. Click one to carry on. **New conversation** starts afresh. A very long conversation asks you to
start a new one; one that is still answering in another tab asks you to wait or start a new one. **Delete** on a
conversation, then **Delete for good**, removes it. A conversation is kept for 90 days after you last used it, then
removed. Nobody else can read your conversations, group admins included.

## Related

- [Using help](?help=shell-help)
- [Using Claude with SyncOS](?help=shell-claude)
- [Users: the Audit log](?help=shell-users)
`,Xe=`---
keys:
title: Using Claude with SyncOS
chain: The platform, Using Claude
tool: shell
views:
ask: a group admin
reviewed: v3.104
sources:
  - src/shell/header.js
  - src/consent/*
  - supabase/functions/mcp/tools/manifest.ts
  - supabase/functions/mcp/tools/tracker/add.ts
  - supabase/functions/mcp/tools/tracker/materials.ts
  - supabase/functions/mcp/tools/estimator/edit.ts
  - supabase/functions/mcp/tools/estimator/parity.ts
  - supabase/functions/mcp/tools/estimator/revision-tools.ts
  - supabase/functions/mcp/tools/report/*
  - supabase/functions/mcp/tools/crm/link-ascora.ts
  - supabase/functions/mcp/tools/tasks/huddle.ts
---
# Using Claude with SyncOS

You can connect Claude to SyncOS so that you can ask it about your jobs, estimates and deals in plain words, and have it
draft changes for you. Claude works as you: it sees what you can see and can change only what you can change. It never
has more access than your own login.

## Connecting

You start the connection from Claude, not from the app. Claude opens the SyncOS connection page in your browser. For now
it still carries the platform's old name: its heading is **Connect Claude to the SBA Platform**.

1. If you are not signed in, sign in there the same way as the app: **Continue with Google** or **Send sign-in link**.
  The link brings you back to this page.
2. The page shows who you are signed in as, and what Claude would get: your email with your level, scope and views.
  If that is not you, press **not you?** and sign in as yourself.
3. Press **Approve** to connect, or **Deny** to refuse. You are returned to Claude.

Approve grants Claude your access and nothing more. If your address is not on the access list, the page offers only
**Deny**. If the page says the request comes from an app that is not the SBA Platform connector, nothing has been
shared: close it.

## What Claude can read

With your views, Claude can read the tracker (jobs, the invoicing schedule, budgets and financials for the entities
your scope covers, and the Monthly table with each figure marked typed, automatic or default), the Estimator
(estimates, the library, materials and labour norms) and the CRM (deals, companies, people, the pipeline). Anything
your views or scope hide is hidden from Claude too.

In an estimate, Claude sees what the editor shows: an item's own fields (its colour, package, tags, board, BMS labour,
control, electrical data and scope text, and where each is inherited from), the full issues list with warnings and
notes, the bill of materials of the estimate or of one item, and a board's feed plan, each row with what the feed would
write and why.

If you can read the Workshop morning huddle, Claude can read it too: one day in full, or the huddles over a range of
days with their notes and issues ([The Workshop schedule](?help=tasks-workshop)).

With the Invoicing view, Claude can also read each job's **material cost from Ascora**, as the Invoicing screen shows
it: every supplier invoice on a job on the invoicing schedule, for the job's whole life, with what is not yet
accepted and what is still committed on open orders shown apart; a branch's jobs, largest first; and the stock lines
(supplier invoices with no job) by supplier and month. The figure includes subcontractors and inter-company charges,
and Claude never adds ACT and NSW together. It is read nightly, so every answer says when it was read. Claude only
reads it: anything wrong is fixed in Ascora ([Invoicing](?help=tracker-invoicing)).

## Asking for a report

Claude can answer report questions for you: totals such as "won deal value by business unit this financial year",
"quotes sent by month for the last six months" or "invoiced to date on my jobs". It uses two connector tools, which
you may see named as Claude works: **What I can report on** lists what your seats let you report on (the sources,
the figures, what each can be grouped and filtered by, and the periods), and **Run a report** gives totals of up to six
figures from one source, grouped by up to two things (or by day, week, month, quarter or financial year), with up to
twelve filters and a period; or, when you ask for a list, the records themselves. Every answer says when the
**job links** were last built (each job's deal, estimate, tracker line and Ascora job, rebuilt every night; see
[Data](?help=settings-data)).

Report answers follow your **seats** in Permissions, not the access you had before the permission sets. With no seat
that covers a report, Claude gets no answer for it. A figure you may not see behind every record of a group shows as
withheld, and the answer says so. If you see only your own deals, groups of fewer than three deals are shown together as
**other**, and reports by day or week, or filtered on one client or salesperson, are not offered.

Estimated cost totals come only as the whole figure or by company (ACT or NSW), for all dates and with no filter.
Claude does not total cost by PM, business unit or job type; for that, ask it for a list of jobs, below. It makes that
list only when you ask for one.

A list of jobs that shows the estimated cost is a list of cost views: Claude asks for it in a way that records each
estimate you see, as opening the estimate would, at most two hundred rows at a time, and tells you how many it
recorded. There is a daily limit on these; when it is reached, the rest of the list shows no cost. Claude only reads
reports: it cannot change anything through them, and it cannot export a report (an export is made from SyncOS, by a
holder of the export right).

Claude cannot answer how many deals are left on [Links to check](?help=crm-links): that count is not a report. Open
the tab in the CRM, where the count is at the top.

Hours on jobs can be reported by person. Please do not ask Claude for hours by person in a session whose record is
kept, such as a Claude Code session on the company brain. Reports of hours by person name field staff as well as
members. If you ask Claude for one, those names are in that session and its record. General time is answered by branch
and month only.

Claude can also search [Connections](?help=reports-graph) and list what an item links to; that page says how.

## What Claude can change

- **Estimates**: it can start a draft estimate, import a schedule into one, start a new revision, and make any change to
  a draft or issued estimate that you can make in the editor: add, delete, rename, move, copy or exclude an item; delete
  a cost line, change its part to another price book part, or set its quantity, unit cost, markup, hours, rate class or
  description;
  add, edit and delete points and their parts, and tick options; type or calculate a kit's BMS labour;
  change the markups, PM, rate classes, sections, packages, allowances, tags, boards and the circuit map; set up the BMS controllers and allocate equipment to them
  (see **Controllers** below). Each change follows the editor's own rules: a unit cost typed
  by Claude is marked typed by hand. A labour line's description works as in the editor:
  Claude can type one or add a labour line with one, and a note on the line saying where its hours came from stays
  after it, as when you type it yourself. When Claude reads an estimate it sees the description and that note apart.
- **Schedules**: when Claude imports a schedule into an estimate (up to 200 rows a call), each row's item is the named
  kit or equipment type itself (else marked unpriced), with optional kW, full load amps, phases, starter and the board
  it is fed from; a new board name is added, at most 20 a call. For identical rows, Claude sends one row with the
  quantity and the tags in the description. Claude can also preview an import, with the quantities to check, or show how rows
  would match, without changing anything. Remembering a wording and learned kits are on the import screen only
  ([Importing an equipment schedule](?help=estimator-schedule-import)). The **Ask** assistant has no match check, and
  sets the electrical fields and the board after the import, one more card.
- **Feeds, copies and revisions**: on an estimate it can edit, Claude can apply a board's feed as the **Feed** dialog
  does (every row at its default, or only the rows you name; an item edited by hand is replaced only when you ask), copy
  the circuit map from another estimate you can see, and copy an item from another estimate or an older revision,
  bringing its rate classes across as a paste does. It can also reprice an estimate from the current price books and
  labour rates, or change its brands, each as a new revision, as the **Revisions** panel does, and delete a draft's
  latest revision (not the only one, nor if it or the one before went to the tracker or is pinned or won on a deal;
  the Audit log keeps it). For now the **Ask** assistant offers none of these: they are done through Claude or on the
  screen. If the library, the price books or the estimate copied from changes between the preview and your yes,
  nothing is saved and Claude must show you a new preview. Claude can check whether an estimate is ready to
  send to the tracker and show what the send would write, but it never sends one: you send it from the estimate yourself.
- **The Monthly tracker**: for the entities your scope covers, it can set the opening backlog, a month's new orders,
  plan or forecast, and a closed month's revenue actual, or clear a typed figure so the automatic one returns. It
  keeps the screen's rules (an open month's actual fills only at close; a closed month's actual is an admin's
  correction) and is stricter than the screen in three ways: it does not change a closed month's plan or forecast
  (they are history); only an admin can set the opening backlog through it; and only an admin can change a closed
  month's bookings through it. The preview lists
  first the figures someone typed that it would replace, then the automatic figures it would set aside, then closed
  months, then how the backlog moves ([The Monthly tracker](?help=tracker-monthly)).
  It can also change the plan's **new orders**, an open month's **forecast** cost of sales, operating expenses and
  other income (clear one for the run rate), and, for finance only (an admin with group scope and Financials), the
  plan's **cost of sales**, **operating expenses** and **other income** for any month, and a closed month's plan
  revenue and new orders. **Loading a budget**: ask Claude to load the FY budget for one entity at a time, with a short
  name (for example "FY27 budget v1"). It prepares one change list (three lines by twelve months), names the budget on
  every figure, and previews the closed months it changes, any figure it replaces and the year's plan net profit.
  Nothing is written until you say yes.
- **Lines in the invoicing schedule**: on a job already in the schedule, it can add a section or variation, or add a
  month to a line or to every section of a job, for example "add V01 and V02 to the Civic Library job" or "add March
  2027 to every section of the Civic Library job". With no months given, the value is spread across the job's remaining
  open months and the line is marked Check forecast ([the job window](?help=tracker-job)). An admin, or an editor in
  their own branch, can do it.
- **Field connection parts**: anyone with the Estimator can have Claude read the table. For an estimating admin, Claude
  can fix a cell's parts from the price books, rename, add, retire or restore a connection, or change its kind, with a
  note saying why; it never types a price ([Field connection parts](?help=estimator-settings-connections)).
- **Sizes**: on a point of an estimate it can edit, Claude can pick a valve, damper actuator, DOL starter or thermal
  meter by size, as the **Size** panel does, or clear the size ([Sizing a point](?help=estimator-points-sizing)). Anyone
  with the Estimator can have Claude read the size tables, or work out a pick without changing an estimate. For an
  estimating admin, Claude can change the size tables, with a note saying why; it never types a price
  ([Size tables](?help=estimator-settings-sizes)).
- **The CRM**: on deals your branch lets you edit, it can add a deal, change its details, move it to another stage, add
  a note and plan an activity. It can add or change a company or a person. It never sends an email or an invite.
- **Ascora quote and job on a deal**: with **Record the Ascora quote and job of a CRM deal** it records a deal's Ascora
  quote number and Ascora job number, as **Confirm** and **Enter a number** do on [Links to check](?help=crm-links), and
  on a won deal whose job is a job of its own it can set the job number too. It first answers what it would change and
  changes nothing; it records only when you say yes. A number already on another deal is refused. Setting a job number
  can start the CRM's automations on it, such as the Delivery folder (when that automation is on), and Claude says so
  first.

## Controllers

Claude can set up the BMS controllers of an estimate and allocate equipment to them, as **Points**, **By controller**
does: add, rename, change or delete a controller (its location, section, family, spare, DI farm, lock and note), change
the control defaults, and set an item's control to its own controller, a shared controller, no controller I/O, or
inherit. It names a controller by its name, so a controller it adds can be used straight away in the same change.
Claude can also read the allocation as the screen shows it: each controller with its equipment, I/O and sized hardware,
the items on their own controller, and **the equipment not yet allocated**.

For example: "add controllers MSSB-RL-01, MSSB-RL-02, MSSB-GL-02 and MSSB-GL-03, put the roof fans on MSSB-RL-01 and
MSSB-RL-02, the ground floor FCUs on MSSB-GL-02 and MSSB-GL-03, and leave the AHUs on their own controllers". Claude
shows one preview: the controllers it adds, each item whose control changes (before and after), and each controller's
I/O and hardware before and after, with the totals. Nothing is saved until you say yes. Deleting a controller moves its
equipment to another controller you name, or leaves it unallocated, and the preview names every item that moves; any
hand-typed lines on the controller go with it, and the preview says how many. A locked controller keeps its hardware,
and the preview says so.

## Preview, then yes

Before Claude changes a figure in the tracker it shows you a preview of exactly what would change, with each value
before and after, and nothing is written. Only when you say yes in the chat does it make the change, and it refuses if
someone else changed those figures in the meantime. An estimate works the same way: Claude first shows the totals before
and after and every item, line and point that would change or be removed, and saves nothing. The save that follows your
yes is tied to that preview: it can save only the changes the preview showed, and it is refused if the estimate was saved
in between. Controller hardware is re-sized as on the screen, so the totals shown are the ones saved. Some CRM steps work the same way: closing a deal as won or lost,
setting or clearing its job number, asking SyncOS for a deal's tender folder or another package folder in Drive, and
telling SyncOS which Drive folder belongs to a deal. Claude itself never moves, shares or deletes a Drive folder. Every
change Claude makes to the tracker is in the Audit log under your name with "via Claude". The assistant behind the
**Ask** button inside SyncOS works the same way: it shows each change as a card, nothing is written until you press
**Apply**, and its changes are marked "via assistant" ([Asking the assistant](?help=shell-assistant)).

## What Claude never does

- It never acts as anyone but you, and never goes past your level, scope or views.
- It never deletes an estimate, and never edits an estimate that is won, lost or archived, an older revision, or one
  another person has open. An estimate open in your own browser it edits only after you press **Hand to Claude**
  there ([The estimate editor](?help=estimator-editor)).
- In the library it writes only your own folders (My kits, the default, and below), never a shared or another
  person's kit (an admin's new skeleton circuit kit aside); an imported kit that would replace one outside them is
  skipped, and the preview says so. It never changes the price books, labour norms or equipment types. It re-sizes
  controller hardware as the screen does after each change; a controller you lock keeps its hardware lines.
- It does not change who has access to SyncOS.
- It does not write the Budget or OPEX figures.
- It does not export reports, and its report answers never change the job links.

## Disconnecting

Open **connected apps** on your chip in the header, find Claude and press **Disconnect**. Claude is cut off within a
minute. You can connect again at any time.

## Related

- [Connected apps](?help=shell-apps)
- [Your account](?help=shell-account)
- [Users: the Audit log](?help=shell-users)
- [Data](?help=settings-data)
`,Qe=`---
keys:
  - shell/feedback
title: Feedback
chain: The platform, Feedback
tool: shell
views:
ask: a group admin
reviewed: v3.81
sources:
  - src/shell/feedback.js
  - src/shell/header.js
---
# Feedback

Feedback is where anyone in the company logs a bug or asks for a feature. Everything logged is visible to everyone, so
the list doubles as the answer to "is this already known?". Open it with **Feedback** in the header; it is there for
every signed-in member.

## Check the list first

The panel opens with the form at the top and the full list below it, newest first. Each row shows what was logged, who
logged it, the date and its status. Read down the list before you type: if your bug is already there, you do not need to
add it again.

## Logging a bug or a request

1. Choose **Bug** or **Feature request**.
2. Write one line that says what happened or what you want. It needs at least three characters.
3. Add detail if it helps: what you did, what you expected, which job or month.
4. Press **Submit**. "Logged, thank you." confirms it and the list refreshes.

Beside the button, "Auto-attached" shows the screen you were on when you opened the panel. It is saved with your item so
whoever picks it up can find the place without asking.

## What the statuses mean

- **new**: logged and not yet looked at.
- **planned**: accepted and waiting for a release.
- **done**: built and shipped.
- **declined**: not going to be built. The reason is recorded and shown in What's new.

Only a group admin can change a status; everyone else sees it as a label. Once the Users and permissions area is switched
on, that is anyone with the manage right and Edit on Users and permissions instead.

## How it reaches a release

Each release in What's new lists the feedback it closed and who raised it, so you can see your request shipped. Items
still planned are listed at the foot of What's new, and a declined item shows "not built:" with the reason, so nothing
just disappears.

## Related

- [What's new](?help=shell-whatsnew)
- [Using help](?help=shell-help)
`,Ke=`---
keys:
title: Getting around
chain: The platform, Getting around
tool: shell
views:
ask: a group admin
reviewed: v3.102
sources:
  - src/shell/rail.js
  - src/shell/registry.js
  - src/shell/nav.js
---
# Getting around

Every screen in SyncOS has the same frame: the tool rail on the left, one header across the top, and the tool itself
below. Once you know the frame you can find any tool and any tab.

## The rail

The rail lists the tools your access opens, in groups that follow the work: Win work (the Estimator and the CRM),
Deliver (Tasks and Workshop), Money and insight (the Budget Tracker) and Run the business (Automations). A group with none of your tools is not shown. The
Home sits first, on its own. Reports is listed under Other tools when your access opens it, and so is Settings
(Permissions), only for a holder of the manage right. Click a tool to open it; the one you are in is marked.

**Collapse** shrinks the rail to a column of two-letter tiles (hover a tile for the tool's name); **Expand** opens it
again. The rail remembers your choice on this browser. Until you choose, it starts collapsed on a narrower screen
and open on a wide one.

## The header

The header carries, from left to right:

- the **crumb**: the name of the tool you are in;
- the **tabs** of that tool (the Budget Tracker's Budget, Monthly tracker, Invoicing schedule and Financials, for
  example). The tabs you see depend on your views;
- at the end, your chip and the platform buttons: Notifications, Feedback, What's new, the **?** for help, **Ask** for
  the assistant (while a group admin has it switched on), Users for a group admin, and the light and dark toggle.

## On a phone

Under tablet width the rail becomes a drawer. Press **Menu** at the top left to open it, pick a tool, and it closes.
Tap outside it or press Escape to close it without choosing. The header keeps the bell and your account button. The
account button opens a panel holding the rest, such as your name, sign out, Feedback, What's new, the **?**, Ask, Users and the
theme, one to a row; tap outside or press Escape to close it. The tabs sit in a row under the header and scroll sideways.

## Leaving a tool with unsaved work

If you switch tools while a tool holds work it has not saved, a **Leave this tool?** box asks first. **Stay** keeps you
where you are; **Leave** goes on and the unsaved work is lost.

## When a tool will not load

A panel takes the tool's place and says what happened:

- "A new version of the tracker is available. Reload to get it." Press **Reload**. This appears after a release.
- "This tool hit a problem. Reload it." Press **Reload tool**. If it comes back, log it in Feedback with what you were
  doing.
- "You don't have access to this tool". Your access changed while the tool was open, or the link points at a tool you
  do not have. Ask a group admin if you need it.

The rest of the app keeps working in each case, and the **?** still opens help for that screen.

## Related

- [Getting started](?help=start)
- [Your account](?help=shell-account)
- [Using help](?help=shell-help)
- [Feedback](?help=shell-feedback)
- [Asking the assistant](?help=shell-assistant)
`,Ze=`---
keys:
title: Using help
chain: The platform, Using help
tool: shell
views:
ask: a group admin
reviewed: v3.92
sources:
  - src/shell/help.js
  - src/modules/help/index.js
---
# Using help

Help is a set of short pages, one for every screen in SyncOS, written for the person using the screen. You open it from
the **?** in the header, beside What's new. On a laptop the button reads "? Help"; on a phone it is a row of the panel
your account button opens, at the top right.
To ask a question in your own words instead, press **Ask**: see [Asking the assistant](?help=shell-assistant).

## Help for the screen you are on

Press **?** and the page for the screen in front of you opens: the tab you are on, the sub-tab, or the window that is
open on top of it (a job window, the Users panel, Feedback, the Ask panel). Close the page with **Close** or Escape and
you are back where you were; nothing on the screen changes while help is open.

The line at the top of a page is its breadcrumb, so you can see which screen it describes. The foot says which release
the page was last checked against ("Updated in" and a version).

## Searching

Type two letters or more in **Search help** and matching pages appear as you type, with the section a match is in.
Press Enter to open the first one, or click any result. Search knows common other words (a claim is found under
invoice, a deal under opportunity), so try the word you would use. If nothing matches, the line under the box offers
to send feedback, which is how a missing page gets written.

Escape clears the search first; a second Escape closes help.

## All help

**All help** at the foot of a page opens the contents. Your tools come first, then **Other tools** (folded: pages for
tools you do not have), then **The platform** (signing in, getting around, your account, and this page). You can read
any page. A page for a tool you do not have opens with the line "You do not have this tool." and who to ask.

Links inside a page open the next page in the same panel; **Back** takes you to the page before. A link to a screen
closes help and takes you there.

## Sharing a page

**Copy link** puts the page's address on your clipboard (if the browser will not allow it, the address appears in a box
for you to copy). Anyone signed in who opens that address lands on the page. If they are not signed in, they sign in
first and then open the link again.

## When a page is wrong or missing

Press **Send feedback** at the foot of the page. Help closes and the Feedback panel opens with the screen already noted.
Say what the page got wrong or what you could not find. Pages are re-checked whenever their screen changes, and a
corrected page ships in the next release.

## Related

- [Getting around](?help=shell-frame)
- [Feedback](?help=shell-feedback)
- [Getting started](?help=start)
- [Asking the assistant](?help=shell-assistant)
`,en=`---
keys:
  - shell/notify
title: Notifications
chain: The platform, Notifications
tool: shell
views:
ask: a group admin
reviewed: v3.87
sources:
  - src/shell/notify.js
---
# Notifications

The **Notifications** button in the header (the bell) collects the things addressed to you: approvals waiting for you,
mentions and notices from automations. A number on the bell counts the ones you have not read.

When an automation fails, including one making or moving a Drive folder, the deal owner and the people who hold
Automations are told, with a link to the deal. If Drive work cannot start because Drive is not set up, the people who
hold Automations get one notice that it is waiting, linked to the run log.

## Chat messages beside the bell

An automation can also send a Google Chat message from the SyncOS app, for example when a claim becomes Ready to
invoice. Those arrive in Google Chat, not on the bell. To get them as direct messages, search for the SyncOS app in
Google Chat once and say hi: see [Chat messages from automations](?help=automations-chat).

## Reading them

Press the bell to open the panel. Your latest twenty notifications are listed, unread first, each with its title, how
long ago it arrived and a line of detail. Click one to mark it read and go straight to what it is about, such as a deal
or an approval. **Mark all read** clears the count without opening anything.

A new notification that arrives while you are working shows a short message at the foot of the screen and adds to the
count. "Nothing for you yet." means the list is empty.

## If you do not see the bell

The bell appears once your notifications have loaded. If it never appears, notifications are not switched on for this
copy of the app.

## Related

- [Approvals and the run log](?help=automations-approvals)
- [Automations](?help=automations)
`,nn=`---
keys:
title: Lists
chain: The platform, Users, Lists
tool: shell
views:
  - group-admin
ask: a group admin
reviewed: v3.93
sources:
  - src/shell/users.js
  - src/modules/tracker/dialogs/lookups.js
  - src/modules/tracker/fin-data.js
---
# Lists

The Lists are the values the Budget Tracker's pickers offer: job types, PMs, and the two status lists. They sit in the
Users panel, below the roster (and below the Assistant block, when there is one), when you open **Users** from the
Budget Tracker. Only a group admin has the Users button.
With the Financials view the panel also holds the P&L account map.

Once the Shared lists area is switched on (see [Permissions](?help=settings-permissions)), anyone with Edit on shared
lists can open them from **shared lists** on the chip, from the Budget Tracker, without the Users panel. Renaming,
retiring and the usage counts need Edit on shared lists for both companies, because the lists are shared across both
branches; adding still works with one company.

## The four lists

- **Job types**: the types a job can have, kept separately for each branch. Pick ACT or NSW beside the heading.
- **PMs**: the project managers a job can name. Each PM also has an email address for the weekly stale-forecast
  reminder and a **weekly nudge** tick. A blank email, or the tick off, means no reminder; their jobs still appear in
  the Monday report.
- **Line statuses**: the claim statuses an invoicing line can have.
- **Job statuses**: the statuses a job can have.

Each entry says how many jobs or lines use it, so you can see what is safe to touch before you touch it.

## Job types and Ascora

Ascora is where job types are set. Once a day the tracker matches its jobs and sections to Ascora by job number and
copies each one's Ascora job type onto it; those jobs show the type read-only in their job window. Any Ascora type the
branch's list does not have yet is added to it at the same time, so you do not need to type Ascora's names here. Only a
job that is not in Ascora gets its type from the picker.

Because Ascora owns those names, renaming a type that Ascora jobs carry is refused with a count of the jobs: change it in
Ascora instead. A newly added type sits in no department until a group admin places it in
[Financials, then Settings](?help=tracker-financials-settings); until then On track shows its lines as Unassigned. The
line under the Departments table there lists every type in no department, and each department's job-type picker offers
this list for the branch.

## Adding

Type the new values in the box under a list, one per line (you can paste a whole column), and press **+ add**. Blanks
and duplicates are skipped. A new status starts with counts-invoiced and admin-only both off; switch them on its row.

## Renaming, retiring and bringing back

**rename** changes the value and repoints every job or line that uses it, in one step, after a confirm that gives the
count. On job types and PMs, **retire** takes a value out of the pickers without touching the jobs that already use it;
**bring back** returns it. A value that sits on jobs but was never added to the list shows "not in the list" and an
**adopt into list** button.

## The two status lists

Statuses carry a key as well as a label. You can rename the label, change the key, or delete a status that nothing uses.
The two built-in statuses (forecast for a line, in progress for a job) cannot be deleted or re-keyed. On a line status,
**counts-invoiced** decides whether a line with that status counts as invoiced, and **admin-only** means only an admin
can choose it on a line. The arrows set the order, and the order here is the order everywhere: the pickers, the filters
and the tiles. Others see a new order after their next reload.

## The P&L account map

**P&L accounts (Financials)** maps each account imported from Xero to a line of the management P&L, per entity. A change
moves every open month at once; a closed month keeps its snapshot until it is reopened and closed again. The flags mark
the wage accounts, the on-cost accounts, annual costs to spread across the year, and materials. An imported account
that is not mapped blocks the month from closing. When an account is renamed in Xero, map the new name and retire the
old one; never delete it.

## Related

- [Users](?help=shell-users)
- [Job statuses and claim statuses](?help=tracker-statuses)
- [The job window](?help=tracker-job)
- [Financials settings: departments](?help=tracker-financials-settings)
`,tn=`---
keys:
  - shell/users
title: Users
chain: The platform, Users
tool: shell
views:
  - group-admin
ask: a group admin
reviewed: v3.93
sources:
  - src/shell/users.js
  - src/shell/audit.js
  - src/shell/member.js
---
# Users

The Users panel is the access list for the whole platform: who can sign in, what they may change, which branch they
cover and which tools and tabs they see. Only a group admin (an admin with group scope) has the **Users** button in the
header. Once the Users and permissions area is switched on (see [Permissions](?help=settings-permissions)), the button
follows the matrix instead: View on Users and permissions with the manage right opens the panel read-only, Edit lets you
change the list, and only someone with Approve can widen a person's access (a higher level, a wider scope or another
view). Anyone else who tries is told to ask them.

## The roster

Each row is one person: name, email, and three settings.

- **Level**: viewer, editor or admin. A viewer reads and changes nothing (their chip says VIEW ONLY). An editor changes
  figures. An admin also manages settings, and with group scope manages this panel.
- **Scope**: group, act or nsw. Group covers both branches; act or nsw limits the person to that branch's figures.
- **Views**: the tools and tabs they get: Budget, Monthly, Invoicing, OPEX, Financials, Estimating, Estimating admin,
  CRM, Automations and Workshop. OPEX opens the account-level detail inside the Budget. Estimating admin needs
  Estimating as well, and everyone needs at least one view.

A change saves the moment you make it ("Updated." confirms it) and takes effect at once: the person's tabs and tools
change without them signing in again, and a tool they lose is replaced by "You don't have access to this tool". You
cannot remove your own admin level; ask another admin.

## Inviting someone

Under **Add user**, type the name and work email, choose the level and scope, and tick the views (Budget, Monthly and
Invoicing are ticked to start). Press **Invite**. The person gets an email to sign in. If the email service is busy, the
member is still added and the message says so; they can use the sign-in link on the sign-in card instead.

## Removing someone

Press the cross at the end of their row and confirm. They lose all access at once. Their sign-in account remains but
opens nothing. Your own row says "you" and has no cross.

## The Assistant block

Under the roster, the **Assistant** block sets up the **Ask** button for everyone. If the assistant is not set up on
the platform yet, there is no block.

- **Switch**: On or Off. Off hides the Ask button for everyone and refuses every request. People see the change the
  next time they load the app; requests are refused at once.
- **Model**: which Claude model answers. One is marked recommended.
- **Monthly allowance (A$ a person)**: how much each person may use in a month. Type the amount and press **Save**.
- **A person's own allowance**: type their email and an amount, then press **Set allowance**. **Remove** on their row
  puts them back on the monthly allowance.
- The exchange rate and the prices per million tokens are shown for reference only. They cannot be changed here.

Two tables show this month and last month: for each person, their turns, calls, dollars used, when they last used it,
how many months running they reached their allowance, and two counts of answers that were cut off or settled twice.
You see counts and money only: nobody can read another person's conversations, group admins included.

**Check key** checks that the platform's key for the assistant works, without spending anything. Every change shows
"Saved." or "Not saved:" with the reason.

## Requests, last 30 days

For someone with the manage right, the panel lists how many requests each person made through Claude and the assistant
in the last 30 days, and the last day they did. It counts requests only; it never shows what was asked.

## The Audit log

At the foot, **Load audit log** shows who changed what across the tracker: invoicing lines, jobs, periods, users,
statuses, clients and the budget. Each row has the time (Sydney time), who did it, the area, the key, the action and the
change from old to new. A change made through Claude says "via Claude" after the name, and one made from an assistant
card says "via assistant". Filter by **Actor** or **Area**, and press **Load 200 more** to go further back.

## The Lists

When you open Users from the Budget Tracker, the panel also holds the Lists: job types, PMs and the two status lists
that the tracker's pickers offer, and the Financials account map. They have their own page:
[Lists](?help=shell-users-lists).

## Related

- [Lists](?help=shell-users-lists)
- [Your account](?help=shell-account)
- [Getting started](?help=start)
- [Asking the assistant](?help=shell-assistant)
`,an=`---
keys:
  - shell/whatsnew
title: What's new
chain: The platform, What's new
tool: shell
views:
ask: a group admin
reviewed: v3.52
sources:
  - src/shell/whatsnew.js
---
# What's new

**What's new** in the header is the release log: every release of the app, newest first, written for the people who
use it rather than for developers.

## Reading a release

Each release shows its version and date, a one-line headline and a short list of what changed. Under
**Closed in this release** are the feedback items it finished, each with the name of the person who raised it.

## The badge

A number on the button counts the releases you have not opened on this browser yet. Open the panel and it clears.

## Not built, and why

A request that was declined is not dropped silently. It appears under the release that decided it, marked
"not built:" with the one-line reason.

## Still planned

The foot of the panel lists every feedback item marked planned that has not shipped yet, with who raised it. If
something you need is missing from the list, add it through [Feedback](?help=shell-feedback).

## Related

- [Feedback](?help=shell-feedback)
`,sn=`---
keys:
title: Getting started
chain: The platform, Getting started
tool: shell
views:
ask: a group admin
reviewed: v3.93.1
sources:
  - src/shell/signin.js
  - src/shell/identity.js
  - src/shell/index.js
---
# Getting started

SyncOS is the Synchronous Group's own platform: one web address, one sign-in, and a rail of tools down the left (the
Budget Tracker, the Estimator, the CRM, Automations and the Home). What you see depends on the access a group admin has
given you. This page covers signing in and the cards you may meet before the app opens.

## Signing in

The sign-in card offers two ways in.

- **Continue with Google**: use your work Google account. If the card says "Google sign-in isn't switched on yet", use
  your work email instead.
- **Send sign-in link**: type your work email and press the button (or Enter). Check your inbox for the link; it opens
  the app at its normal web address, so open it on the device you want to use.

Signing in only proves who you are. Whether you get in is decided by the access list: if your address is not on it, you
see the No access card whichever way you signed in.

## When you get in

The app opens on the tool your link pointed at, or on the Budget Tracker (Home if you have none of its tabs). The rail
lists only the tools your access opens, and the header shows your name. To find your way around, see
[Getting around](?help=shell-frame).

## The cards you may see instead

- **Offline**: the app could not load its sign-in library. Check your connection, then press **Retry**.
- **Connection problem**: the app could not check your access. This is a network hiccup, not a change to your access.
  Press **Retry**.
- **Couldn't load**: a tool's data did not arrive. Press **Retry**; if it keeps happening, log it in Feedback.
- **No access**: your address is not on the access list. The card names the address you signed in with and asks you
  to ask a group admin to add you. Press **Sign out** to try a different account.

## When you were signed out

If your sign-in link expired, or you signed out in another tab, the app stops and shows a **Signed out** card with
**Sign in again**. If the browser is offline at that moment, the card waits and reloads by itself when the connection
is back. The sign-in card then says why you were signed out, for example "You signed out." If an edit you had not saved
was lost, the card says so in red: "Any unsaved edit was not stored." A note with the same words can also appear at the
top of the page after you sign back in; press **Dismiss** to clear it.

A tab signed in as someone else in the same browser stops too, and says so, so one person's work never lands under
another person's name.

## Related

- [Getting around](?help=shell-frame)
- [Your account: the chip and signing out](?help=shell-account)
- [Users: who has access](?help=shell-users)
- [Using help](?help=shell-help)
`,on=`---
keys:
  - tasks/project/calendar
title: Calendar and days off
chain: Tasks, a project, Calendar
tool: tasks
views:
ask: a group admin
reviewed: v3.93
sources:
  - src/modules/tasks-calendar/screens/view.js
  - src/modules/tasks-calendar/screens/days-off.js
  - src/modules/tasks-calendar/lib/grid.js
  - src/modules/tasks-calendar/lib/moves-dialog.js
---
# Calendar and days off

The **Calendar** tab shows a project's tasks and milestones on the day each is due; a task with only a start date sits
on its start. **Options**, **Include subtasks** adds subtasks, dashed. Anyone who can see the project sees it; moving
a date needs the right to change that task.

## Month and week

**Month** shows the weeks that touch the month, Monday first, and **Week** one week with taller days. **Today** and the
two arrows move between periods; your place is kept while you switch tabs. Weekends and days off are shaded and a
day off shows its name. A month day shows three tasks; **+2 more** lists the rest.

A task shows a round tick, a milestone a green diamond, then the name and the champion's initials. A finished task is
grey, a late one red, and a waiting one shows a lock. Click a task to open it. Click an empty day and choose
**Add a task due** to add it on the List tab.

## Moving a task to another day

Drag the task with a mouse or a pen. On a touch screen, or from the keyboard, open the task's **...** menu, choose
**Change the due date**, pick the day and press **Change**. A task with a start and a due date keeps its length in
working days. When nothing else has to move, the change is made at once. When tasks waiting on it would move too, the
**Change the dates** window lists them first, as on [the timeline](?help=tasks-timeline).

## Days off

Any Tasks approver sees **Days off**. It lists the year's public holidays and company days off for the project's
branch, with the branch each applies to. Under **Add a day off**, give a date, a label and this branch or every branch,
then press **Add**; **Remove** takes one away. Other people see the days off but cannot change them. Only an admin
can set a day off for every branch; a branch's Tasks approvers set their own branch's.

Adding a day off moves no task. To push waiting tasks past it, use **Reschedule all** on the Timeline tab.

## Related

- [A project's timeline](?help=tasks-timeline)
- [Dashboard and key resources](?help=tasks-dashboard)
- [A project](?help=tasks-project)
`,rn=`---
keys:
title: Writing comments and descriptions
chain: Tasks, a task, Comments
tool: tasks
views:
ask: a group admin
reviewed: v3.91
sources:
  - src/modules/tasks/screens/comments.js
  - src/modules/tasks/lib/rich.js
  - src/modules/tasks/data/store-mentions.js
---
# Writing comments and descriptions

A task's comments and the descriptions of tasks and projects are written in the same editor. Type / for formatting
and @ to name someone.

## Formatting with /

Type / to open the menu: Heading 1, 2 and 3, Text, Bulleted list, Numbered list, Checklist, Table, Separator, Quote,
Code, Link, Mention a person, Date and Emoji. Keep typing to narrow the list and press Enter to pick one. Escape
closes the menu and leaves the task open. Bold, italic and underline are on the toolbar, or Ctrl and B, I or U (Cmd on
a Mac).

## Mentioning someone

Type @ and part of a name. The list offers only the people who can see the project. When you **Post** a comment, each
person you named gets a bell with the task. Naming someone in a task's description sends them one bell, the first
time they are named in it; naming them in a project's description sends none.

## Links and files

A link that starts with https:// opens in a new tab; any other address shows as plain text. Files cannot be attached
or pasted here.

## Changing a comment

**Edit** and **Delete** show on the comments you may change. Delete asks first. A comment you are part way through is
kept if the page redraws.

## Related

- [A project](?help=tasks-project)
- [My work and All tasks](?help=tasks-my-work)
- [Waiting on another task](?help=tasks-waiting)
`,hn=`---
keys:
  - tasks/project/dashboard
title: Dashboard and key resources
chain: Tasks, a project, Dashboard
tool: tasks
views:
ask: a group admin
reviewed: v3.93
sources:
  - src/modules/tasks-dashboard/screens/dashboard.js
  - src/modules/tasks-dashboard/lib/charts.js
  - src/modules/tasks-project-extras/screens/extras.js
  - src/modules/tasks-project-extras/screens/links-dialog.js
  - src/modules/tasks-project-extras/screens/activity.js
---
# Dashboard and key resources

The **Dashboard** tab sums up a project at a glance for anyone who can see it. It counts the project's tasks and
milestones; subtasks are not counted unless you tick **Include subtasks**, which counts each subtask in its task's
section. Your choice is remembered on this browser.

## The four numbers

**Completed**, **Incomplete**, **Overdue** and **Total**. A task is overdue when it is not done and its due date has
passed; the figure turns red when there are any.

## The four charts

- **Incomplete tasks by section**: a bar for each section, the overdue part of each bar marked.
- **Tasks by status**: a ring of completed, overdue, waiting and open tasks, with the total in the middle.
- **Upcoming tasks by assignee**: the unfinished tasks due in the next fourteen days, by champion, up to eight people,
  then Others, with Unassigned last.
- **Completion over time**: the last twelve weeks, one line for all tasks and one for the finished ones.

Each chart's footer says what it counts, and **See all** opens the List tab. A project with no tasks shows a short
sentence in each chart.

## Key resources and activity

These are on the project's Overview tab. **Project roles** names each person as Owner, by the role a template gave them,
or as Member. **Key resources** has the linked opportunity, its Drive folder when you can see the opportunity, and the
project's own links. Anyone who can change the project can **Add links** or **Edit links**: up to twenty, each a label
and an address starting https://, opening in a new tab. **See all activity** under Activity shows every change, with
**Show older** for more.

## Related

- [A project](?help=tasks-project)
- [A project's timeline](?help=tasks-timeline)
- [Calendar and days off](?help=tasks-calendar)
`,dn=`---
keys:
title: Fields, filter, sort and group
chain: Tasks, a project, List
tool: tasks
views:
ask: a group admin
reviewed: v3.93
sources:
  - src/modules/tasks-fields/screens/fields.js
  - src/modules/tasks-filter/screens/bar.js
  - src/modules/tasks-filter/lib/model.js
---
# Fields, filter, sort and group

A project's List can carry fields of your own, such as a board name or a test result, and can be filtered, sorted and
grouped to show just the tasks you want.

## Your own fields

Click **+** at the end of the List's headings and pick a kind: Text, Number, Date, Single-select, Multi-select or
People. Give it a name (and, for a select, its options and colours), then **Create field**. A project holds up to
twenty fields and a select up to fifty options. A field's kind is fixed once it is made: to change it, delete the field
and make a new one. A people field offers the people who can see the project. Putting someone in a people field
sends them one bell; they are not told again while they stay in it.

Click a field's heading for **Rename**, **Edit options**, **Move left**, **Move right** and **Delete field**. Deleting
asks first and can be undone straight after. Taking options away says how many tasks hold them and clears them.
Changing fields needs the right to change the project; filling in a value needs the right to change the task. On a
phone the fields are in the task panel, under **Fields**.

## Filter

**Filter** opens a panel above the rows. Use a quick filter (Incomplete, Completed, Just my tasks, Overdue, Due this
week, Due next week, Waiting) or **+ Add filter** for a rule: a field, how to compare and a value. Every rule must
match; the values picked in one rule match any of them. The panel says how many tasks are shown, and **Clear** takes
every filter and the search off.

## Sort, group and search

**Sort** by name, due date, champion, created or updated. **Group** by section (the usual), champion, due date or done.
Your own fields can be used to filter, sort and group too. While the List is sorted, or grouped by anything but
section, rows cannot be dragged or moved and the add rows are hidden. The search box shows the tasks with every word in
the name, the description or the job number.

Your choice is kept for each project, in this browser only. **Options** shows or hides every subtask and resets
filter, sort and group. The Board uses the same filter and search, and My work has its own.

## Related

- [A project](?help=tasks-project)
- [My work and All tasks](?help=tasks-my-work)
- [Waiting on another task](?help=tasks-waiting)
`,ln=`---
keys:
title: Import tasks from a CSV file
chain: Tasks, Import
tool: tasks
views:
ask: a group admin
reviewed: v3.93
sources:
  - src/modules/tasks-import/screens/dialog.js
  - src/modules/tasks-import/screens/log.js
  - src/modules/tasks/screens/import-hook.js
---
# Import tasks from a CSV file

Tasks can come in from a spreadsheet saved as a CSV file. **New project from CSV** on the Projects screen makes a new
project from the file. **Import tasks from CSV** on a project's menu adds the tasks to that project. Both open the same
window, in four steps.

1. **The file.** Choose a CSV file (at most 1 MiB and 2,000 rows), or paste rows copied from a spreadsheet with the
  header line first. For a new project, give its name, branch and business unit.
2. **The columns.** Each column shows a few example values and the field it fills. Point it at another field or ignore
  it. One column must fill Name: every task needs a name.
3. **Preview.** Every line is checked and shown with any warning or error; nothing is saved, and a new project is made
  only when you import. With errors, tick **Skip the lines with errors and import the rest**, or fix the file.
4. **Import.** The tasks are made as the preview showed. If the project changed since the preview, preview it again.

## The import log

A project's Overview lists its imports, newest first: who, when, the file and how many rows were made and skipped.
**Undo** removes the tasks an import made that nobody has changed since; changed tasks stay. It asks first, and is
offered for seven days after the import, to people who can change the project.

## Related

- [Templates](?help=tasks-templates)
- [Tasks and projects](?help=tasks)
- [A project](?help=tasks-project)
`,cn=`---
keys:
  - tasks/my
  - tasks/all
title: My work and All tasks
chain: Tasks, My work
tool: tasks
views:
ask: a group admin
reviewed: v3.93
sources:
  - src/modules/tasks/screens/my-work.js
  - src/modules/tasks/screens/all-tasks.js
  - src/modules/tasks/lib/buckets.js
  - src/modules/tasks/widgets.js
---
# My work and All tasks

**My work** is your list across every project: the tasks given to you and, if you use the CRM, your open CRM
activities, together in one place. **All tasks** searches the tasks of every project you can see.

## My work

Your work is grouped by when it is due, on Sydney dates:

- **Overdue**: due before today.
- **Today**: due today.
- **This week**: due by Sunday. On a Saturday or a Sunday, this means the week ahead.
- **Later** and **No date**.

The four figures at the top count what is overdue, due today, due this week and open. Tick the circle beside a task
to mark it done; it leaves the list. Click a task's name to open it. A subtask given to you is listed under its
task's name; **Options**, **Include subtasks** hides them.

A CRM activity is marked **CRM**. It has no tick here: click it to open its opportunity and finish it there.

**Open and done** also shows what was ticked in the last week, under **Done recently**. **New task** adds a task to
one of your projects, given to you. A Tasks approver can pick another person to see their work.

## All tasks

One bar sits above the list: **Filter**, **Sort**, **Group**, **Options** and a search box. Each works on every task of
every project you can see, not only the tasks shown. Type words from a task's name, description or job number, or its
project's name, to search. Subtasks are left out unless **Options** has **Include subtasks** on; each then shows its
task's name above its own, and the count says how many of each.

**Filter** starts at your incomplete tasks: **Incomplete**, and **Champion or helper** is you. Take a rule off, or
**Clear**, to see every task; a list you clear stays that way. Add rules for the champion, the helpers, either of them,
the project, the section, the dates, the type, waiting, the job number or the hours. Custom fields are not offered here,
as they differ between projects.
**Group** starts at **Project**; it can also be the champion, the due date, done, or **None**. Your choices are kept in
this browser. **Show more** loads the next 100 tasks.

## On your Home

Add the **My work** card to your Home to see the overdue, today and this week counts and your next few items. Click
an item to open it, or **Open My work** for the full list.

## Related

- [Tasks and projects](?help=tasks)
- [A project](?help=tasks-project)
- [Home](?help=home)
`,pn=`---
keys:
  - tasks/project
title: A project
chain: Tasks, a project
tool: tasks
views:
ask: a group admin
reviewed: v3.93
sources:
  - src/modules/tasks/screens/project.js
  - src/modules/tasks/screens/list.js
  - src/modules/tasks/screens/board.js
  - src/modules/tasks/screens/task-drawer.js
  - src/modules/tasks/screens/comments.js
---
# A project

A project page has six tabs: **Overview**, **List**, **Board**, **Timeline**, **Dashboard** and **Calendar**. The head
shows its reference, name, status, job number and the opportunity it came from. The **...** menu archives or reopens it,
makes it private and, for a Tasks approver, deletes it. What you can change depends on your access and on each task.

The **Timeline**, **Dashboard** and **Calendar** tabs have their own pages: [A project's timeline](?help=tasks-timeline),
[Dashboard and key resources](?help=tasks-dashboard) and [Calendar and days off](?help=tasks-calendar). See also
[Fields, filter, sort and group](?help=tasks-fields), [Waiting on another task](?help=tasks-waiting),
[Writing comments and descriptions](?help=tasks-comments) and [Import tasks from a CSV file](?help=tasks-import).

## List

Sections run down the page with their tasks under them. Click a task's name to open its panel; **Rename** is in the
row's **...** menu. The champion shows as a circle and a name, with its own menu to pick another person. Click the due
date to change it; each change is saved on its own. Only a task with subtasks has the arrow, which shows them
with a done count, such as **1 of 3**; **Add subtask** in the row's **...** menu adds one. Type in the add row at the foot of a
section and press Enter to add a task. To reorder, drag a row onto another row, or use the row's **...** menu:
**Move up**, **Move down** or **Move to section**.

## Board

Each section is a column and each task a card showing its assignee, due date, subtasks count and job number. A card's **...** menu has **Add subtask**.

- Drag a card to another column or to a new place in its column. On a phone or tablet, press and hold the card for a
  moment, then drag.
- With the keyboard, or on a phone, use the card's **...** menu: **Move to** a section, **Move up**, **Move down**,
  **Move to top** or **Move to bottom**.
- Tick the circle to mark a task done. **Hide done** tucks finished cards away.
- **+ Add task** at the foot of a column adds a task there; **+ Add section** adds a column.

The card moves once the change is saved. On a phone the board shows one column at a time; pick the column above it.

## A task

Click a task to open it beside the project. Set its assignee, team, start and due dates, the job number, the allocated
hours and the delivery date. Write a description, add **Subtasks** (the **+**, a name, then an optional champion and due date) and tick them. Comments go at the foot: type
@ and a name to mention someone, and they are told in their bell. The history lists every change. **Delete task**
removes it; a deleted task can be restored from its page.

## Overview

The Overview holds the description, the linked opportunity (**Link an opportunity** or **Unlink**), the job number,
dates, hours, the owner, the team, the business unit, **Who can see it** and the members. **Activity** lists the project's changes.
A job number can be on more than one project; you are told when another project already uses it. An opportunity has
one live project: linking needs CRM edit for the opportunity, and is refused while another active or on-hold project
holds it.
A date typed into a date box is saved when you leave the box, and only a whole date with a year from 1900.

## When someone else changed it

Pages do not update live. If you save a change after someone else changed the same task or project, you are told it
changed since you loaded it, and the page shows the newest version. Make your change again if it is still needed.

## Related

- [Tasks and projects](?help=tasks)
- [My work and All tasks](?help=tasks-my-work)
`,un=`---
keys:
  - tasks/templates
title: Templates
chain: Tasks, Templates
tool: tasks
views:
ask: a group admin
reviewed: v3.92
sources:
  - src/modules/tasks-templates/screens/templates.js
  - src/modules/tasks-templates/screens/from-template.js
  - src/modules/tasks-templates/screens/template-mode.js
  - src/modules/tasks/screens/template-mode.js
---
# Templates

A template is a project plan you can use again. Its tasks carry a role, a start offset and a number of working days
instead of a person and dates. A project made from it gets real people and real dates.

## The Templates tab

**Templates** lists every template, switched on first. Each card shows its sections, tasks, subtasks,
milestones and links, the roles it uses, the sections that repeat per board, and the job types it is picked for when
an opportunity is Won. **Open** shows the template's own page. **Use** starts a project from a template that is
switched on. A Tasks approver also gets **New template**, **Edit** and **Switch on** or **Switch off**.

## A template's page

A template opens like a project, with a note at the top saying it is a template. In its tasks, **Role**, **Offset** and
**Days** take the place of the champion and the dates, and only a Tasks approver can change them. The offset counts
working days from the project's start; a task that waits on another starts when that one is due. **Repeat per board**
on a section's menu makes that section once for each board. The page's menu offers **Duplicate** (a new template copied
from this one) and **Switch on** or **Switch off**.

## A new project from a template

**From a template** on Projects, or in the New project window, opens the dialog. Pick a template that is switched on,
then give a name, an opportunity, a start date, the board names (one a line) and a person for each role. **Preview**
shows the counts, the first and last dates and any role left without a person; nothing is saved. **Make the project**
makes it and opens it. The new project also gets the template's custom fields, empty.

An opportunity can make its project from a template too: see [An opportunity](?help=crm-deal). To bring tasks in
from a spreadsheet instead, see [Import tasks from a CSV file](?help=tasks-import).

## Related

- [Tasks and projects](?help=tasks)
- [A project](?help=tasks-project)
- [Waiting on another task](?help=tasks-waiting)
`,mn=`---
keys:
  - tasks/project/timeline
title: A project's timeline
chain: Tasks, a project, Timeline
tool: tasks
views:
ask: a group admin
reviewed: v3.93
sources:
  - src/modules/tasks-timeline/screens/timeline.js
  - src/modules/tasks-timeline/lib/map.js
  - src/modules/tasks-timeline/lib/moves-dialog.js
---
# A project's timeline

The **Timeline** tab draws a project's dated tasks as bars across the calendar, by section, so you can see what runs
when and what waits on what. Anyone who can see the project sees it; moving a date needs the right to change that task.

## Reading the timeline

Each section is a row you can close and open. A milestone is a diamond and arrows join a task to the tasks waiting on
it. A finished task is green, a late one red, and a task waiting on an unfinished task is amber with a lock before its
name. Weekends and days off are shaded and a line marks today. **Days**, **Weeks** and **Months** zoom, **Today**
comes back to today and the two arrows move a screen earlier or later. **Options** turns **Include subtasks** and
the arrows on or off. Click a task to open it.

## Moving a task

With a mouse or a pen, drag a bar to move the task, or drag its end to change its due date. On a touch screen a finger
scrolls instead: open the task and set its dates there. Nothing is saved yet: the **Change the dates** window lists
every task that would move, with its dates before and after and why. Press **Change the dates** to make every change
together, or **Cancel** to put the bar back. Finished tasks, tasks you cannot change and every task while you are
viewing as someone else do not move.

## How dates move

- A waiting task may start on the day the task it waits on is due, or a lag's number of working days after it.
- Tasks waiting on the one you moved that would now start too early move later, keeping their length in working days.
  Weekends and days off are skipped.
- A date you set yourself is kept, even when it is before the task it waits on is due; the window shows a warning.
- A task you cannot change stays put and is listed as left where it is.

## No date and Reschedule all

**No date** with a count lists the tasks with no date; give one a due date there and it joins the timeline.
**Reschedule all** checks every task against the tasks it waits on and moves any that start too early to the first day
they may start. It only moves tasks later. Use it after a day off is added on the Calendar tab. You see the changes
before anything is saved.

## Related

- [Calendar and days off](?help=tasks-calendar)
- [Waiting on another task](?help=tasks-waiting)
- [A project](?help=tasks-project)
`,wn=`---
keys:
title: Waiting on another task
chain: Tasks, a task, Links
tool: tasks
views:
ask: a group admin
reviewed: v3.92
sources:
  - src/modules/tasks-templates/screens/relations.js
  - src/modules/tasks/screens/task-drawer.js
  - src/modules/tasks/screens/list.js
  - src/modules/tasks/screens/board.js
---
# Waiting on another task

A task can wait on another task in the same project, such as a commissioning step that cannot start until the install
is done. The links are in the **Links** panel of the open task.

## Adding a link

Under **Links**, choose **This task waits on**, **This task comes before** or **Related to**, pick the other task (a
subtask is not offered: it is part of its task) and press **Add link**. Anyone who can change one of the two
tasks can add a link. A waiting link can have a lag in working days: the task may start that many working days after the
other is due. With no lag it may start on the day the other is due. A loop of tasks waiting on each other, or the same
link twice, is refused.

## While a task waits

The panel lists **Waiting on**, **Blocking** and **Related**. A task waiting on a task that is not done shows a lock and
"Waiting on" with that task's name, in the List, on the Board and in the task. It cannot be marked done until every task
it waits on is done. Anything else about it can still be changed, its dates included. When the last one is done, its
champion and helpers get a bell saying it is ready to start. A related link never makes a task wait.

## Removing a link

A task's champion can remove a link their task waits on; the project's owner and the other task's champion are then
told in their bell. Otherwise a **Waiting on** or **Blocking** link is removed only by someone who can change the
project. A **Related** link can be removed by anyone who can change either task.

## Related

- [A project's timeline](?help=tasks-timeline)
- [A project](?help=tasks-project)
- [Templates](?help=tasks-templates)
`,yn=`---
keys:
  - tasks/workshop/boards
title: Switchboards and stages
chain: Tasks, Workshop, Boards
tool: tasks
views:
ask: a group admin
reviewed: v3.93
sources:
  - src/modules/tasks-workshop/screens/boards.js
  - src/modules/tasks-workshop/screens/panel.js
  - src/modules/tasks-workshop/screens/dispatch.js
---
# Switchboards and stages

**Boards** lists every switchboard you can see, and a board's panel holds everything about it. Search by name, job
number or builder, and choose **Open**, **Delivered in the last 14 days**, **Needs set-up** or **Mine**. Click a heading
to sort and a row to open it.

## A board

A board's facts are the build dates and builder (from its
Board Manufacturing task), the job number, the allocated build hours and the delivery date on site. With the right to
change the board, **Change dates or builder** opens the same **Move** window as a drag on the schedule. Supervisors and
the project's editors change the job number, hours and delivery date in the panel itself. **Open the project** is shown
only to people who can see the project.

## The nine stages

Design, Sent for Approval, Approved, Materials Ordered, Materials Received, In Construction, Build Complete, Testing and
Delivered. Each is a task or subtask of the board, ticked when done. The board's stage is the last one ticked;
the screens show the next one. The panel lists all nine: ticked ones with their date and who ticked them, the next one
marked **Next**, a step the board has no task for greyed with **no step on this board**, and a step waiting on an
unfinished task with a lock and what it waits on.

## Setting a stage

Tap a step: **Set the stage to** lists what will be ticked and unticked; nothing changes until you confirm. Setting a
stage ticks every step up to it and unticks every step after it. Ticking Build Complete also finishes the Board
Manufacturing task. Delivered ends the board: it leaves **Open** and shows under **Delivered in the last 14 days**.

## Hours used

The **Hours** column and the panel show the hours booked in Ascora against the board's job number beside the allocated
hours, such as 12 of 40 h. Only hours booked by people on the workshop list who build, and whose Ascora login is linked
to their SyncOS sign-in, count as used. Everyone else's time on the job is shown as
**Other hours on this job (not workshop)**. A job number with no suffix counts every sub-job of that job, and when two
boards share one the panel says **shared with** the other boards. A board with no job number shows a dash.

The figures are as at last night's Ascora feed, dated in the panel; hours before 1 July 2026 are not counted.

Only the workshop list, Switchboards approvers and people who see the job's actuals see hours used. A job number can be
on one project's boards only.

## Dispatch

Dispatch is when a board leaves the workshop: a date, an optional time and a note. **Left** stamps the time and who
pressed it; **Not left after all** takes the stamp away. The Dispatch tab groups boards under Overdue, Today, Tomorrow
(the next working day), Later and Left in the last 14 days; **Add a dispatch** picks a board with no date.

## Set-up and marks

SyncOS finds a board's stage tasks by name once, when the board is made, so renaming a task later changes nothing. When
a step's task cannot be found, or has been deleted, the board shows a **Set up** pill. In the panel's Tasks list, a
supervisor or the project's editor can use **Mark as** on a task to make it that step, or press
**Find the stages again** to look for the missing ones by name.

## Related

- [The Workshop schedule](?help=tasks-workshop)
- [Hours, leave and people](?help=tasks-workshop-hours)
- [Waiting on another task](?help=tasks-waiting)
`,gn=`---
keys:
  - tasks/workshop/hours
title: Hours, leave and people
chain: Tasks, Workshop, Hours
tool: tasks
views:
ask: a group admin
reviewed: v3.93.1
sources:
  - src/modules/tasks-workshop-hours/screens/hours.js
  - src/modules/tasks-workshop-hours/screens/my-leave.js
  - src/modules/tasks-workshop-hours/screens/setup.js
  - src/modules/tasks-workshop-hours/lib/words.js
---
# Hours, leave and people

**Hours** shows each builder's booked build hours in a month against their time available. Only the workshop list and
Switchboards approvers see it, the list and anyone's leave. **Set-up**, beside it, is for supervisors and Switchboards
approvers: the workshop list, leave and settings.

## Reading a month

Use the arrows to move a month and **This month** to come back. The first line says how fresh the Ascora figures are.
Each builder's row shows a bar of allocated against available hours, the two figures, and their leave and public
holiday hours. A builder over their time shows how many hours over in red. Click a row to see the boards behind the
figure, the leave and public holidays that cost hours, and their nine-day-fortnight days.

## How the time is counted

- Every Monday to Friday is an 8 hour day for everyone who builds. A supervisor can change the hours a day in Set-up.
- Leave and public holidays come off at 8 hours a weekday. Leave entered with hours is spread over its weekdays, at most
  8 hours a day.
- The nine-day-fortnight day costs nothing: the longer days make it up.
- A board's allocated hours are spread evenly over the weekdays of its build window, and the share in the month counts.

**Unassigned** gives the boards with no builder.

## Suggestions

When one builder is over and another has room, **Suggestions** offers to move a board that has not started from the
busiest builder to the one with the most room; **Review** opens the **Move** window, and only **Move the board**
makes the change.

## Leave

Leave comes from Ascora overnight: annual, carer's, long service and similar leave counts, and so do public holidays
and nine-day-fortnight days entered there. Sick leave, training and toolbox talks are not brought in. Leave can also be
typed in. When a day is in both Ascora and typed leave it is counted once: the typed entry reads
**counted once: Ascora has** with the dates.

Everyone on the workshop list sees only that a person is away and when. The type of leave and the note show only to
supervisors, Switchboards approvers and the person themself.

## Your own leave

People on the workshop list see **My leave** above the table. **Add my leave** takes the first and last day, the kind,
hours for part of a day, and an optional type and note. You can change or remove the leave you entered. Leave a
supervisor entered for you reads **entered by your supervisor**, and leave from Ascora reads **from Ascora**: neither
can be changed here. Your supervisors are told when you add leave.

## Hours logged

Each row can show the hours that builder booked in Ascora that month on boards' jobs, from 1 July 2026. The workshop
list and Switchboards approvers see them, and so does Claude when one of them asks.

## People and settings

In **Set-up**, a supervisor adds a person with **Add a person** and changes their role, whether they build, their
colour, their nine-day-fortnight weekday and one of its dates, and whether they are active. Nobody is ever deleted, only
made inactive. Under **Leave**, **Add leave** enters leave for anyone on the list. **Settings** holds the hours a day,
how many days ahead the alerts warn, who to raise them with, and the template the import uses.

A person who shows **not linked** has no Ascora login linked to their SyncOS sign-in, so none of their Ascora hours or
leave can show.

## Related

- [The Workshop schedule](?help=tasks-workshop)
- [Switchboards and stages](?help=tasks-workshop-boards)
- [Import a workshop schedule](?help=tasks-workshop-import)
`,fn=`---
keys:
  - tasks/workshop/import
title: Import a workshop schedule
chain: Tasks, Workshop, Set-up, Import a schedule
tool: tasks
views:
ask: a group admin
reviewed: v3.93.1
sources:
  - src/modules/tasks-workshop-import/index.js
  - src/modules/tasks-workshop-hours/screens/setup.js
---
# Import a workshop schedule

A supervisor or a Switchboards approver can bring the workshop's current schedule in from a CSV file, one row a board.
Open **Set-up** on the Workshop tab and press **Import a schedule**. Nothing is made until you have seen what the file
will do.

## The file

Choose the file in the window. The first line names the columns; upper or lower case, spaces or underscores, in any
order. Every row needs:

- **project**: the project's name.
- **board**: the board's label, different from the project's other boards.

The rest are optional:

- **job_number**: the job number as it is in Ascora, with .01 or .02 for a second board of the same job.
- **builder**: the builder's e-mail address. They must be on the workshop list as a builder.
- **start** and **finish**: the build window, as 2027-02-01 or 01/02/2027.
- **allocated_hours**, **delivery_date** (due on site) and **dispatch_date** (leaves the workshop).
- **stage**: the last stage ticked, such as Approved or Materials Ordered. Blank means nothing is ticked.
- **owner**: the project manager's e-mail address; blank means you. **branch**: Switchboards unless it says ACT or
  NSW. **bu**: the business unit, such as act.bms-projects; a new project in ACT or NSW needs one, or its rows are
  skipped. All three are read from a job's first row. A board in an ACT or NSW project still joins the workshop's
  schedule like any other.
- **project_ref**: an existing project's reference, to add the board to that project. You must be able to edit it.

## What each job becomes

Each job becomes a full project made from the import's template (Synchronous Project unless a supervisor chose another
in Set-up), with one switchboard section for each of the job's boards; the other sections arrive open and unassigned. A
row with a **project_ref**, or the exact name of a live project of the same company that you can edit, is added to that
project instead; the job number alone never chooses a project. A row for a project you cannot edit is skipped, without
saying whether it exists. A row whose job number another project already uses is still imported; the line shows a
warning.

## The template check

The window first checks the template. A template with no switchboard section, or with no Board Manufacturing task in it,
cannot be used: a board would have no build dates or builder, so the import stops and says so. When some stage steps are
missing from the template, the import goes ahead and every line says which stages cannot be set. A row asking for a
missing stage is set to the last stage before it, and its boards show the **Set up** pill afterwards.

## The dry run

Every row is listed with what will happen to it: a new project and board, a board added, or skipped with the reason.
A row is skipped, never guessed at, when a required value is missing, a value is not valid, the builder is not on the
workshop list, the owner has no Tasks, the project already has a board with that label, or the project reference is
unknown. **Skipped** shows only the rows that will not be imported, with their reasons. Press the import button, which
names the boards and projects it will make, such as **Import 4 boards into 2 projects**. If anything changed since the
dry run, it says so and offers **Preview again**. **Choose another file** starts over.

A stage step that waits on another open task is not ticked, nor any step after it; that row's line says which task it
waits on.

## After the import

Nobody is notified. There is no undo: a wrong project is deleted by a Tasks approver like any project. Importing the
same file again skips every row, so a fixed file can be imported safely. A file makes at most 60 new projects, and a new
project takes at most 50 boards from one file. The Workshop shows the new boards as soon as the import finishes.

## Related

- [The Workshop schedule](?help=tasks-workshop)
- [Hours, leave and people](?help=tasks-workshop-hours)
- [Templates](?help=tasks-templates)
`,bn=`---
keys:
  - tasks/workshop
title: The Workshop schedule
chain: Tasks, Workshop
tool: tasks
views:
ask: a group admin
reviewed: v3.95
sources:
  - src/modules/tasks-workshop/index.js
  - src/modules/tasks-workshop-schedule/index.js
  - src/modules/tasks-workshop-screen/index.js
  - src/modules/tasks/lib/routes.js
---
# The Workshop schedule

**Workshop**, under Deliver in the menu, is the switchboard workshop's schedule: who builds each board, on which days,
how far along it is and when it leaves. Everyone with Tasks sees it. The workshop list and Switchboards approvers
(Tasks approvers in the Switchboards business unit) see every board, the builders, leave and hours; anyone else sees
only the boards of projects they can open, by board.

## Where the boards come from

A board is a switchboard section of a Tasks project. A project made from a template with switchboards puts one
section here for each board named when it was made. A board's build dates and
builder are the dates and the assignee of its Board Manufacturing task, so the project and the schedule always agree.

## The tabs

- **Schedule** draws the boards as bars, **By builder** or **By board**, over a week to a year.
- **Calendar** shows a month of the same bars, with a chip on the day a board leaves.
- **Boards** lists every board and opens a board's panel. See [Switchboards and stages](?help=tasks-workshop-boards).
- **Dispatch** lists when boards leave the workshop.
- **Hours** compares each builder's booked hours with their time available. See
  [Hours, leave and people](?help=tasks-workshop-hours).
- **Huddle** is the morning huddle: the agenda, each builder's yesterday and today, and open issues.
- **Set-up** is shown to supervisors and Switchboards approvers.

## Reading the schedule

Choose **Week**, **Month**, **3 months**, **6 months** or **Year**; **Today**, **Earlier** and **Later** move the
period. By builder, each builder has a row, then **Unassigned**; the heading gives the boards and hours in the period.
A bar reads the project and board, the next stage and the allocated hours. It is dashed until the drawings are
approved, then filled; amber when built, green once delivered, and red with a triangle when overdue. A bar marked **Set up** has a stage whose task cannot be found.
By board, a bar takes its builder's colour.

Weekends, days off and a builder's leave are shaded; nine-day-fortnight days are marked **9DF**. Boards with no build
dates wait under **No dates**. Click a bar for its details.

## Moving a board

Press and hold a bar until it lifts, then drag it to other days or, by builder, to another person's row; drag its right
end to change the finish. The **Move** window shows the change, the tasks that move with it and any caution, such
as leave or a full month. **Move the board** saves it; **Cancel** puts the bar back.

Without a drag, open the board and press **Change dates or builder**. A delivered or built board does not lift.

## Who can do what

- Anyone on the workshop list can move any board and set its stage and its dispatch.
- Supervisors and the project's editors can also change a board's allocated hours, job number and delivery date.
- Supervisors and Switchboards approvers keep the workshop list, leave and the settings. Only a Switchboards approver
  makes someone a supervisor or chooses the Chat space. Approvers in other units have no workshop powers.
- On the workshop list but not the project: the board and its panel only.
- A members-only project's board goes only to a builder who is a member: an editor's move adds them; else its
  owner or an editor adds them in **Project roles**.
- **Workshop access** alone: see below.
- With View in Tasks nothing can be changed; viewing as a workshop person shows their Workshop, read only.

## Workshop access

A builder who only needs the Workshop can be given **Workshop access** instead of a SyncOS view and a Tasks seat. With
it alone you sign in straight to the Workshop: the schedule, calendar, boards, dispatch, the huddle and your Hours. In
Tasks you get only **My work**, which lists your build tasks; each opens its board. On a board you are building you can
set the stage, tick its tasks and add comments; on other boards you see the stages only. You cannot move a board, set
dispatch or open projects. Home, the Budget Tracker, the CRM, Ask and the Claude connector are not included.

Admins give it in **Settings > Permissions > People**, with a reason. Supervisors and Switchboards approvers give it in
**Workshop > Set-up**, and the person is then offered in **Add a person**.

Viewing as a workshop person shows their own Workshop, Hours and huddle included, read only.

## Alerts

The alerts chip counts the boards that need a look: not approved with the build about to start, not started with
delivery close, overdue, and a builder away during a build. Open it for each, most urgent first.

A morning post of these alerts to a Google Chat space is not switched on yet. The Alerts panel shows supervisors
what it would post. A leave clash names only the builder and the dates.

## The morning huddle

**Huddle** holds one entry a day. Its agenda comes from the schedule at the first save: deliveries and dispatches in
the next 7 days, stage changes since the last huddle, boards with no builder, who is away and who is over hours. Each
builder has **Done yesterday** and **Plan for today**, beside the last plan with **Carry over**. Open issues carry
forward until closed; **Make a task** adds one to the board's project.

Supervisors and Switchboards approvers write it; everyone on the workshop list reads it, including a builder with only
Workshop access. Only today's huddle can be started, so a missed day cannot be filled in afterwards; an earlier day's
huddle needs **Reopen** to change it.

**Ask** and Claude can read the huddles, their notes and their issues for anyone with Tasks who can read them here
(for example "what was raised at yesterday's huddle"), but never change them.

## The wall screen

**Screen**, beside the alerts chip, opens a read-only big-screen view for the workshop TV: today's date and the time,
dispatches and deliveries in the next 7 days, the huddle's open issues and each builder's plan for today, the boards
of the next 2 weeks by stage with overdue ones flagged, who is away today and later this week (names only) and the
days off. It never shows dollars, hours, leave types or the huddle's notes. A long list turns its pages by itself and
the screen reads again every minute. If it cannot read for 10 minutes it says **Out of date since** that time.

To put it on the TV, a supervisor signs the TV's browser in with the workshop screen's own login: a member with
**Workshop access** only, on the workshop list as a builder who does not build. Open **Workshop**, press **Screen**,
then make the browser full screen. The screen reloads itself each night. If it says it needs signing in again, sign
the TV in again with that login. **Exit**, small at the top right, goes back to the Workshop.

## Related

- [Import a workshop schedule](?help=tasks-workshop-import)
`,kn=`---
keys:
  - tasks/projects
  - tasks/teams
title: Tasks and projects
chain: Tasks, Projects
tool: tasks
views:
ask: a group admin
reviewed: v3.93
sources:
  - src/modules/tasks/index.js
  - src/modules/tasks/screens/projects.js
  - src/modules/tasks/screens/dialogs.js
  - src/modules/tasks/screens/teams.js
---
# Tasks and projects

Tasks is where a job's work is planned and ticked off: projects with sections, tasks, subtasks, one assignee, dates
and comments. Open it from **Deliver** in the left rail. It opens on [My work](?help=tasks-my-work); **Projects** lists
every project you can see.

## Finding a project

Type part of a name, a project reference or a job number in the search box. Narrow the list by status, branch, owner
or team, or tick **Mine** for the projects you own or are a member of. Each row shows how many tasks are open and
overdue. Archived projects are left out until you pick **Archived** in the status filter.

## Making a project

Click **New project**. The quickest way is **From opportunity**: pick the opportunity and the name, job number, branch
and owner fill from it, so nothing is typed twice. You can also make a project with no opportunity: give it a name and
a branch, and choose its **Business unit** from the units you may make projects in (when you have only one it is
already chosen; a Switchboards project is in Switchboards). Click
**Make the project**, then add sections and tasks on its page (see [A project](?help=tasks-project)).

## Who sees what

- A project **Open to the company** is seen by everyone with Tasks in its company and business unit.
- A **Private** project is seen only by its owner, its members and Tasks approvers over its owner.
- Some people see only the business units on their own seat. They see an open project in another unit when they own
  it or are a member. An open project with **No business unit** is seen by everyone with Tasks in its company.
- Whoever can change a project can move it to another business unit on its Overview. Anyone working on one of its
  tasks who could no longer see it is kept on as a member, so nobody loses a task.
- With View you can read everything you can see but change nothing. With Edit you add tasks, sections and comments
  and change the tasks you are given or made. Approve also deletes and restores projects and manages teams.

The Permissions editor shows a Tasks row with its levels, but no record counts for it.

## Teams

A team is a group of people to give work to, such as a branch's install crew or the workshop. It does not change who
can see a project. Tasks approvers see the **Teams** tab: click **New team** or **Edit**, set the name, the branch and
the members, mark a lead, then **Save team**.

## Related

- [My work and All tasks](?help=tasks-my-work)
- [A project](?help=tasks-project)
- [Templates](?help=tasks-templates)
- [Import tasks from a CSV file](?help=tasks-import)
- [An opportunity](?help=crm-deal)
`,vn=`---
keys:
  - tracker/add-job
title: Adding a job
chain: Budget Tracker, Invoicing, Add a job
tool: tracker
views:
  - invoicing
ask: a finance admin
reviewed: v3.87
sources:
  - src/modules/tracker/dialogs/wizard.js
  - src/modules/tracker-invoicing/index.js
  - src/modules/tracker-invoicing/cards.js
---
# Adding a job

**+ Add job** on the invoicing schedule opens a short wizard, and it is the only way to create a job by hand. It asks for
the job's details, its parts and a forecast for every part, and it will not create the job until every part is forecast
in full. That rule is what keeps the revenue forecast honest: a job with no forecast would sit in the schedule adding
nothing.

An admin can add a job in any branch. An editor can add one in their own branch only, so the Branch box is fixed for
them. If you do not see the button, ask a finance admin.

## Step 1: Job details

- **Job number**: J then six or seven digits, the Ascora job number. The box says at once if the shape is wrong, and
  checks whether the number is already taken (it says "Checking the number" while it asks).
- **Branch**, **Job name**, **Customer** (pick from the list or type a new one) and **Job type**. Once the job is in
  Ascora, the tracker takes Ascora's job type at its next daily match and shows it read-only.
- **Sync BA PM** and **Sync BA Tech** (optional): the project manager and the technician. Put a service job's technician
  in Tech, not in PM; the weekly forecast reminders go to the PM only. Pick **Add new** in either list to add a name.
- **Invoice day**: the day of the month you usually claim, in words such as "15th".
- **Job shape**: a **Single-section job** has one quoted value and skips the Sections step. A **Sectioned job** splits
  the contract into parts you claim separately.
- **Base scope quoted $**: required for a single-section job, because it is the only place its value lives. A sectioned
  job holds its value in the sections instead, and you can give a **Job value $** for the sections to add up to.
- **PO value $** and **PO month** (optional): the customer's order value and the month it arrived, kept on the job.
  The Monthly tracker's new orders come from Ascora each night (or are typed there); they are not read from here.
- **Status**: the job's status from the list.

## Step 2: Sections (sectioned jobs only)

Add each part with a **Label**, a **Type** (Mech-Elec, MSSB, Controls or Other) and its **Quoted $**. **Standard split**
fills in Mech-Elec, Switchboard (MSSB) and BMS (Controls) for you to price. The line under the list adds the sections up
and says whether they foot to the job value, or how far short or over they are.

## Step 3: Variations

Approved extra scope on top of the contract, each with a label and a quoted value. You can skip this step and add
variations later from the job window.

## Step 4: Forecast schedule

Each part gets a row. Set the **Schedule $** (the claim), the **Start month**, **Over N months** and a **Spread** (Even,
Front-loaded or Back-loaded), and the wizard spreads the claim over those months in whole dollars. You can also give
estimated materials, labour hours or labour dollars, and subbies; these are optional and spread the same way.

The **Forecast completeness** bar at the top shows how much of the quoted value is scheduled. Each part must be forecast
to its own value, within a dollar, and over is caught as well as under. When every part says forecast in full,
**Create job + forecast** lights up.

## When it is refused

- **A closed month**: if any scheduled month is closed for the branch, an editor is told which one. Move the schedule into
  open months, or ask an admin to reopen the month.
- **A taken number**: sections and variations are numbered from the job (the job number, a dot, then two digits), so a
  base number whose section numbers are already used is refused. Pick another base number.
- **No answer from the server**: the wizard locks and says the job may or may not have been created. Press **Retry check**
  rather than creating it again; if it keeps failing, reload the page and look for the job in the schedule.

Once the job is created the wizard closes, the schedule shows the new job expanded, and its job window opens so you can
check the months.

## Related

- [The job window](?help=tracker-job)
- [A job from an estimate](?help=tracker-import-estimate)
- [Importing jobs from a file](?help=tracker-import-jobs)
- [The invoicing schedule](?help=tracker-invoicing)
`,An=`---
keys:
  - tracker/budget
title: Budget and OPEX
chain: Budget Tracker, Budget
tool: tracker
views:
  - budget
ask: a finance admin
reviewed: v3.52
sources:
  - src/modules/tracker-budget/index.js
  - src/modules/tracker/model-budget.js
  - src/modules/tracker/markup.js
---
# Budget and OPEX

The Budget tab shows each business unit's revenue and EBIT for a year, and lets the people who set targets type them in
for the years ahead. Last year's actuals come from Xero and Ascora; the budget years are what you type here. With the
OPEX view you also see the operating expenses, budget against actual.

## Choosing the entity and the year

The bar above the tabs sets what you are looking at:

- **Entity**: Group, ACT or NSW. Group adds the two branches together and has nothing of its own to edit, so you edit in
  ACT or NSW.
- **Year**: **FY26 actual**, then each budget year. The actual year is read-only.

A note beside them says how that entity's units are costed. The two branches use different bases, and the notes at the
foot of the page explain both.

## The tiles

Four tiles across the top: **Revenue**, **EBIT**, **Other income** and **Net (pre-tax)**, each with a line saying what it
is measured on. **All metrics** opens a drawer with the memo figures, such as the tax provision (a memo, not in the
ledger).

## The units table

Each row is a business unit, with a total row at the foot. In the actual year you see **Revenue**, **EBIT**, **Margin**
and **% of rev**, with a small bar for each unit's share; some units list their parts beneath them.

In a budget year the columns are **Revenue target**, **EBIT**, **Margin**, **Growth %** and **Target %** (the target EBIT
margin). An editor can type in three of them, for that year only:

- a **Revenue target** in dollars (you can type it short, such as a number followed by k or M);
- or a **Growth %** against the year before;
- and a **Target %** for the EBIT margin.

EBIT and margin then work themselves out. Revenue chains from year to year, so a change to one year flows into the years
after it, never the years before. A year you have not set uses a default growth. Switch the Year above to set each year
in turn.

**Reset** in the bar puts the growth, margin and revenue target assumptions for the entity on screen back to their
defaults, for every year and for everyone who uses the tracker. It asks first, and it does not touch OPEX or the Monthly
tracker.

## The two charts

**EBIT by unit** shows each unit's profit or loss as a bar either side of zero. **Revenue mix** shows each unit's share of
the entity's revenue. Hover a bar to see its figures.

## The OPEX panel

**Operating expenses, budget vs actual** appears only for people with the OPEX view; ask a finance admin if you need it.
It lists each line item grouped by category, with **FY26 actual**, **Budget**, **Actual** and **Variance**. Spending over
budget shows red, because higher spend is worse.

In ACT or NSW an editor can type the budget and actual for each line, add a line with **+ Add line** (name it in the new
row), and remove one with the cross at the end of its row. Group shows the two branches together, read-only; an
account's Group actual appears only once both branches carrying it have reported. The line under the table explains what
the totals cover.

## Saving

Your changes save as you go and are shared with everyone who has the Budget view. The chip beside your name says saving
or saved. If someone else saved first, the tracker shows you both versions to choose from.

## Export and density

**Export CSV** downloads the view on screen. The density switch beside it makes the rows compact or comfortable. On a
phone the tables become read-only cards.

## Related

- [Someone else saved](?help=tracker-conflict)
- [The Monthly tracker](?help=tracker-monthly)
- [The Budget Tracker](?help=tracker)
- [Financials: the P&L](?help=tracker-financials)
`,jn=`---
keys:
  - tracker/conflict
title: Someone else saved
chain: Budget Tracker, Someone else saved
tool: tracker
views:
ask: a finance admin
reviewed: v3.78
sources:
  - src/modules/tracker/dialogs/conflict.js
  - src/modules/tracker/saves-vs.js
---
# Someone else saved

The Budget tab, the OPEX panel and the Monthly tracker are shared: several people can type into them at once, and their
changes merge. When you and a colleague change the same figure and they saved first, the tracker does not quietly keep
one of you. It stops and shows the window **Somebody saved the Budget before you** (or the OPEX). The chip beside your
name says NOT SAVED, someone else saved first.

Nothing has been written and nothing of yours has been lost yet.

Anyone who can type into the Budget tab or the Monthly tracker can meet this window, so the page asks for no particular
view: it is listed for everyone with the Budget Tracker.

## Choosing a version

The table lists every value you changed, with **Your value** and **Their value** side by side. Then:

- **Reapply mine** puts your changes back on top of their version and saves again. Their other changes stay.
- **Take theirs** drops your changes to those values and keeps theirs.

Neither button is pressed by Enter, so read the list first. If you are not sure whose figure is right, ask the colleague
before you choose.

## Decide later

The cross at the top (its tip says **Decide later**), or a click outside the window, closes it without choosing. Then:

- Your values stay on screen, and nothing is sent. While the clash waits, none of your changes are saved, not only
  the clashed ones: for a Budget clash nothing of the Budget tab or the Monthly tracker, for an OPEX clash nothing of
  the OPEX. The chip beside your name keeps saying NOT SAVED.
- The window comes back the next time the tracker tries to save: after your next change, or when you come back to the
  browser tab. It lists the values still in question.
- If you leave the page with the clash still open, the tracker warns you first. Leave anyway and your changes are lost.

If the list is empty, nothing of yours is outstanding: reload the page to see their version.

## Related

- [Budget and OPEX](?help=tracker-budget)
- [The Monthly tracker](?help=tracker-monthly)
- [The Budget Tracker: saving and the sync chip](?help=tracker)
`,Tn=`---
keys:
  - tracker/financials/import
title: Importing a month
chain: Budget Tracker, Financials, Admin, Import a month
tool: tracker
views:
  - financials
  - admin
ask: a finance admin
reviewed: v3.89
sources:
  - src/modules/tracker-financials/index.js
  - src/modules/tracker/fin-data.js
---
# Importing a month

Each entity's P&L comes in from Xero one file at a time. Importing is a group admin task, done per entity: switch the
Entity to ACT or NSW first (Combined has no import of its own).

## Getting the file from Xero

In Xero, open Reports, then Profit and Loss, and export it as a CSV. Use one entity, the accrual basis, monthly columns,
in Australian dollars excluding GST. A file with several months imports every month in it.

## The preview

Choose the file. Before anything is written, the panel lists each month in the file with its rows, Income, COS, Opex,
Other inc and Net profit, and a Check: "ties to the file" when the month's own totals add up. A month that does not tie
says why and is skipped. If no month ties, the file is not imported and the reasons are listed.

Then press the button, which says how many months it will import and into which entity.

## What it replaces

Importing an open month again replaces that month's figures with the new file, as a new version; the Month panel shows
the last import. A closed month is never replaced: it is **checked against Xero, not imported**. The file's figures for
it are validated as an import would be and kept as a check, and the Month panel says whether Xero now differs from the
figures stored at the close, section by section. The Monthly tab shows the same for revenue. The stored figure stands;
to take the new one, reopen the month, import it again and close it. Each month is imported or checked on its own, so
one refusal never undoes the others.

At each month end, export the financial year to date rather than the single month: the new month is imported and every
earlier closed month is checked in the same step.

## Related

- [Financials: the P&L and its tiles](?help=tracker-financials)
- [Financials settings](?help=tracker-financials-settings)
`,Sn=`---
keys:
  - tracker/financials/settings
title: Settings
chain: Budget Tracker, Financials, Admin, Settings
tool: tracker
views:
  - financials
  - group-admin
ask: a group admin
reviewed: v3.89
sources:
  - src/modules/tracker-financials/index.js
  - src/modules/tracker/fin-data.js
---
# Financials settings

These settings are per entity (ACT or NSW; the Combined view has none) and they feed two places: the Financials tiles and
the On track tab in Invoicing. Editing them is a group admin action: only a group admin with the Financials view sees the
Admin tab and can save. Everyone else with the Financials view sees the values read-only at the foot of the P&L.

## The fields

- **Standard week (hours)**: what a full-time week is at Synchronous. It sets the basis the chargeable hours are quoted
  on, and the per-hour tiles name it when you hover them.
- **Chargeable hours / month**: the entity's billable hours a month. Once the Departments table below has rows, this is
  the table's total, saved with it, and is shown rather than typed. Remove every department to type a figure here again.
- **Charge-out rate $/h**: the hourly rate the absorbed cost per hour is measured against on the Financials tiles.
- **On-cost estimate %**: feeds the Estimate column only, the one shown beside a month that has no on-cost posted at
  all. It is never in a total. Type it as a fraction: 0.15 is 15 percent.
- **Monthly overhead $ (On track)**: the overhead On track shares out across this branch's departments by their share of
  the billable hours. Leave it blank and On track uses the normalised overhead run-rate instead; type it when you want a
  planning figure rather than history.

The standard week, the chargeable hours and the charge-out rate are display settings: they are not frozen when a month
closes, so changing one moves the per-hour tiles for closed months too.

## Departments and overhead

The Departments table is how On track knows who does what. Each row is a department with:

- **Name**: as you want it to read on the On track tab.
- **Job types**: the job types whose lines count for this department, shown as chips. A type can be in one department
  only; a type in no department sends its lines to Unassigned. Projects is never placed: it is a parent-only type and the
  sections carry the work.
- **Headcount** and **Monthly hours**: the people in the department and the hours they are expected to charge in a normal
  month. The table's total becomes the entity's chargeable hours.

Add a row for a new department, remove one that has closed, then **Save settings**. The change shows on On track at its
next refresh.

## Picking job types

Click **Add job types** on a row. A list opens below it with every job type for the branch: the job types in Lists, which
the nightly Ascora sync keeps up to date, plus any type a job of the branch carries. Type in the search box to narrow a
long list. Tick a type to add it to the department, and untick it (or press the cross on its chip) to take it off.

Some types cannot be ticked, and say why:

- **in** another department: a type sits in one department only. To move it, untick it on that department's row first,
  then tick it here.
- **parent-only**: Projects, whose sections carry the department's type.
- a name with a comma, which the setting cannot hold: rename it in Lists first.

A chip marked "not in the job-type list" is a type the setting holds that the branch's list no longer has, for example one
renamed in Ascora. Its lines still count until you take it off.

From the keyboard: Tab to **Add job types** and press Enter; the arrow keys move between the search box and the types,
Space ticks one, and Escape closes the list. The save checks everything it checked before (a type in two departments,
Projects, the names and the hours) and saves nothing if one fails.

## Adjusting a month

Below the departments, **Adjust months** gives one department a different headcount or hours from one month to another
(up to 24; a blank To is one month): someone on leave, a new starter. An adjusted month shows a star beside the department
on On track. Months you do not adjust use the normal figures.

Staff allocation has its own help page.

## Where the labour rate lives

The branch's labour rate per hour is not here: it is the rate box at the top of the On track tab, for a group admin or the
branch's admin. The two are kept apart because the rate is a schedule setting every editor's lines use, while the
overhead and departments are finance settings.

## Phone

On a phone these settings are read-only; save changes from a laptop.

## Related

- [On track](?help=tracker-invoicing-ontrack)
- [Financials: the P&L and its tiles](?help=tracker-financials)
- [Lists: job types](?help=shell-users-lists)
`,Cn=`---
keys:
title: Staff allocation
chain: Budget Tracker, Financials, Settings, Staff allocation
tool: tracker
views:
  - financials
ask: a group admin
reviewed: v3.89
sources:
  - src/modules/tracker-staffing/index.js
  - src/modules/tracker-staffing/model.js
  - src/modules/tracker/fin-data.js
---
# Staff allocation

Staff allocation lists the people who do billable work. Add people ticks them from a suggested list or you can type a
name. Each person has monthly billable hours (128 unless you change it). You can change the figure from a chosen month
onward; earlier months keep the old figure. For each month, split a person across departments by percentage; the total
cannot pass 100, and anything under 100 is time that is not billable. Where a department has anyone allocated for a
month, its billable hours on On track are the allocated hours and the department shows a star; a month with nobody
allocated uses the typed figure. Apply to months copies one split across a run of months. Only group admins with the
Financials view can change it.
`,On=`---
keys:
  - tracker/financials
title: Financials: the P&L and its tiles
chain: Budget Tracker, Financials, P&L
tool: tracker
views:
  - financials
ask: a group admin
reviewed: v3.89
sources:
  - src/modules/tracker-financials/index.js
  - src/modules/tracker/fin-data.js
---
# Financials: the P&L and its tiles

Financials is the management P&L, built from the Xero Profit and Loss each entity imports month by month. It shows every
imported month side by side, the year to date against the budget, and the tiles that say how the business is running:
revenue, margin, overheads, EBIT, and behind them the run-rates and break-even.

The cost plan (cost of sales, operating expenses and other income by month) lives with the Monthly report, not with
this budget line: see [The Monthly tracker](?help=tracker-monthly).

## Choosing what you see

The bar across the top has:

- **Entity**: ACT, NSW or Combined. A branch member sees their own entity only. Combined is ACT and NSW added together
  before eliminations, and a month shows a Combined figure only once both entities have closed it.
- **Basis**: Posted, Adjusted or Compare (see below).
- **Month**: the month the side panels and the bridges talk about. Each month in the list says open or closed.
- **Compact** and **Comfortable**: how tightly the table's rows are packed.

## Choosing the basis

**Posted** is the imported Xero file to the cent, every account in the section it was posted to. **Adjusted** is the
management view: on-costs allocated to direct labour by the wage share, and some accounts reclassed into the line they
belong to. Every adjustment moves money between lines, so net profit before tax is the same in both.

**Compare** shows Posted and Adj side by side for each month, with the figures that moved highlighted. On the selected
month's Adj column a **bridge** button lists that month's moves under the table. The **Bridges** panel below the table
explains each month in full: the on-cost allocation, the reclasses, and an estimate column that appears only when no
on-costs were posted at all (it is never in a total).

## Reading the table

The rows are grouped into Income, Cost of sales, Overheads and Below the line. Each month's column says "open" until the
month is closed. A month marked "does not reconcile" did not reproduce its imported file: re-import it and do not use its
figures until you have. After the months come **YTD closed only** (closed months only), **FY to date** (any imported
month, open or closed), **Budget** and **Var**. Budget is the revenue line only for now; every other line shows a dash,
not a nought.

## The tiles

Four tiles sit above the table: **Revenue**, **GM%**, **Overheads** and **EBIT**. They are worked out over the run-rate
window, the last three closed months, and the bar's note names those months. Hover a tile to see how it is worked out.

**Run-rate and break-even** opens the rest: loaded GM%, direct labour as a share of revenue, the overhead, D&A and loaded
labour run-rates, the contribution margin ratio, the two break-evens, and the costs per chargeable hour. Your choice to
keep it open is remembered.

## What the badges mean

- **incomplete**: an overhead category holds an annual account with no annual reference, so its run-rate is a trailing
  average rather than the true yearly cost. The figure is still a number, not a blank. The annual reference figures are
  set by a group admin: ask one.
- **timing**: posted materials and the schedule's actual materials differ a lot in at least one month, so the break-even
  is noisy because cost and revenue landed in different months.
- **excludes D&A (set in Settings)**: there is no depreciation figure, so the break-even is understated.

A tile with no closed month yet says so, and one whose figures did not load says "unavailable". Neither is a nought.

## The month and unmapped accounts

The panel on the right shows the selected month as OPEN or CLOSED, who closed it and when, and its last import. A group
admin closes the month here with the Close button that names it, and reopens it the same way. Below it,
**Unmapped accounts** lists any Xero account the P&L does not yet know where to put. They count inside their Xero
section, so net profit still ties, but a month cannot be closed until they are mapped in Users, then Lists, P&L accounts.

When a closed month has been checked against a later Xero export ([Importing a month](?help=tracker-financials-import)),
the panel says when, and whether Xero now differs from the figures stored at the close, section by section. The
panel's first line counts the closed months that differ. The stored figures stand: reopen, import and close to take the
new ones.

## Admin

The Xero import and the reference figures are done by a group admin. A group admin also sees **P&L** and **Admin** in
the bar, and **Import a month**. Admin holds two tabs: Import a month and Settings. Everyone else sees the same two
panels below the P&L, read-only.

On a phone the Financials tab is read-only.

## Related

- [Importing a month](?help=tracker-financials-import)
- [Financials settings](?help=tracker-financials-settings)
- [On track](?help=tracker-invoicing-ontrack)
- [Lists: P&L accounts](?help=shell-users-lists)
`,En=`---
keys:
  - tracker/import-estimate
title: A job from an estimate
chain: Budget Tracker, Invoicing, Import from estimate file
tool: tracker
views:
  - invoicing
ask: a finance admin
reviewed: v3.92.1
sources:
  - src/modules/tracker-import/index.js
  - src/modules/tracker/deps.js
  - src/modules/tracker/index.js
---
# A job from an estimate

A won estimate can become a tracker job without retyping it: the job, its sections and a forecast for every month come
across in one go. There are two ways in, and both end in the same preview.

- **Send to tracker** from the Estimator. The tracker opens on the invoicing schedule with the preview already filled in.
  If the tracker says the hand-off has expired, send it again from the Estimator.
- **Import from estimate file...** on the invoicing schedule, for the export file the estimating workbook writes (a .json
  file). Choose the file; nothing is written until you press Import.

Both need the Invoicing view as an admin, or as an editor in your own branch. If you do not see the button, ask a
finance admin.

## Choosing a file

Pick the workbook's export file. Two files look similar and are turned away with a sentence each:

- an Estimator save file (the file Open file reads in the Estimator) is not a workbook export: open the estimate in the
  Estimator and use Send to tracker instead;
- an Estimator hand-over only arrives through Send to tracker, never as a file.

A file that is not an export at all stays on this step with the reason listed.

## The preview

Nothing has been written yet. The preview shows:

- **The job card**: job number, name, customer, project manager, branch, job type, status, invoice day and the quoted
  total (ex GST).
- **Sections**: each part with its type, quoted value, number of months, forecast, and a **Footing** column that says OK,
  or how far short or over the part's months are.
- **Months**: every month of the forecast by section, with the claim, labour, materials and subcontractor figures.
- **Checks**: the refusals in one colour and the warnings in another.

A refusal stops the import and leaves **Import** greyed out. The common ones:

- the job number, or one of its section numbers (the job number, a dot, then two digits), already exists, active or
  archived; the file needs a new job number;
- you cannot add jobs to that branch;
- a month in the schedule is closed for the branch (an admin can still import; an editor asks an admin to reopen it);
- the sections do not add up to the total, or a part's months do not add up to it.

A warning does not stop the import. It tells you something to tidy afterwards: the PM is not on the PM list, the customer
is not on the customer list, the job type is not one of the branch's job types, or the job has no status.

When every check passes the list says so in one line. Press **Import**. **Back** returns to the file step and
**Cancel** closes without writing anything.

## What lands where

The job is created the way the setup wizard creates it: the parent job, one line per section numbered from the job, and
each month's forecast claim, labour, materials and subbies on those lines. The dialog closes, the schedule shows the job
expanded, its job window opens, and a message says how many sections and months came across. Check the months in the job
window, then set anything the warnings named. Once the job and its sections are in Ascora, their job types follow
Ascora's at the tracker's next daily match.

## When the server does not answer

If the reply goes missing, the dialog asks the server whether the job exists rather than guessing. It then either says
the job was not created (you can try again), reloads the schedule and opens the job because it was created, or says it
cannot tell yet. In that last case press **Retry check**, or reload the page and look for the job in the schedule before
importing again. Never import twice while it is unsure.

## Related

- [The estimate editor: Send to tracker](?help=estimator-editor)
- [Adding a job by hand](?help=tracker-add-job)
- [The job window](?help=tracker-job)
- [Lists: PMs and job types](?help=shell-users-lists)
`,xn=`---
keys:
  - tracker/import-jobs
title: Importing jobs from a file
chain: Budget Tracker, Invoicing, Import jobs
tool: tracker
views:
  - invoicing
  - admin
ask: a finance admin
reviewed: v3.87
sources:
  - src/modules/tracker/dialogs/import-jobs.js
  - src/modules/tracker/dialogs/import-calc.js
---
# Importing jobs from a file

**Import jobs** on the invoicing schedule creates many single-section jobs at once from Ascora's standard job export, one
job per row, each with its whole value forecast in one month. It is for admins only.

## The file and the options

Choose the export (a .csv file), or paste the rows from Google Sheets or Excel, with or without the header row. Then set
the **Branch**, the **Forecast month** every job's value goes into, and an **Invoice day for every job** (or leave it
blank). Two options: **Tech = PM** fills each job's technician with its PM, and
**Jobs assigned to me in Ascora have no PM yet** (shown when you are on the PM list) treats your own name in the file
as a placeholder rather than the real PM. Press **Next**.

## The preview

Nothing is created yet. Each row shows the job number, name, value, job type, customer, PM, tech and status. A row that
needs a look says why; a row that will be skipped says why under its job number. Untick a row to leave it out, correct a
cell, or use **Set for ticked rows** to give many rows the same job type, customer, PM or status. Then press the Import
button, which says how many jobs it will create.

The jobs are created one at a time, the way the wizard creates them. **Stop after this one** halts the run cleanly.
The job type you import is a starting point: at its next daily match with Ascora each job takes Ascora's job type, which
the job window then shows read-only.

## Undo

When it finishes, **Undo this import** removes the jobs it created. The last few imports stay under **Recent imports** in
this browser for a week, each with its own **Undo**. A job someone has since changed, or one with an actual or a note
typed on it, is not removed until that is put back; the window says which and why.

## Related

- [Adding a job by hand](?help=tracker-add-job)
- [The invoicing schedule](?help=tracker-invoicing)
- [Lists: PMs and job types](?help=shell-users-lists)
`,In=`---
keys:
  - tracker/invoicing/ontrack
title: On track
chain: Budget Tracker, Invoicing, On track
tool: tracker
views:
  - invoicing
ask: a finance admin
reviewed: v3.89
sources:
  - src/modules/tracker-invoicing/ontrack.js
  - src/modules/tracker/inv-model.js
  - src/shared/tracker-calc/invoicing.js
---
# On track

On track answers one question for your branch and the months on screen: are the jobs we are working on paying for the
people working on them? It takes the schedule you already keep (forecast and actual claims, materials, subbies and hours
per job per month) and adds the branch's overhead, so each department sees its own position rather than one number for
the whole branch.

## The two tables

With several months on screen each table adds them up, each month worked out with its own rate, hours, overhead and
stock. Actual counts past months whole, this month to date and no later month. If a month has no labour rate, no labour
or position is shown.

**Forecast (whole month)** uses the forecast figures on every job line for the month. It is what the month looks like if
everything lands as planned.

**Actual (month to date)** uses the actual figures entered so far, and scales the overhead to the part of the month that
has passed (the heading shows the percentage). Early in the month this table is thin; by the last week it is the real
answer.

Each table has a row per department (set up in Financials, then Settings), an Unassigned row when some lines have no
department, a Workshop stock row when stock has been bought against no job, and a Total.

## What each column means

- **Revenue**: the claims on the lines in that department for the month.
- **Headcount** and **Monthly billable hours**: the department's people and the hours they are expected to charge, from
  Settings. A star on the name means the month was adjusted in Settings (someone on leave, a new starter). A star can
  also mean the month's hours come from staff allocation; hover to see which.
- **Hours on jobs**: the hours entered on the job lines (estimated hours in the Forecast table, actual hours in the Actual
  table).
- **Hours gap**: hours on jobs against billable hours. Red (short of work) means fewer hours are booked than the
  department's people have. In the Forecast table amber (need more labour) means more are booked than they have, and
  green means the two match; in the Actual table anything not short is green.
- **Hours costed**: the hours the labour is costed on, the larger of hours on jobs and billable hours. Idle people still
  cost, so the larger figure is used.
- **Cost of delivery labour**: the hours costed at the branch's labour rate.
- **% of billable hours**: the department's share of the branch's billable hours. The overhead is shared out by it.
- **Allocated overhead**: the branch's monthly overhead times that share (and times the part of the month elapsed in the
  Actual table). The overhead comes from Settings; if none is typed there, the tracker uses the branch's average from its
  closed months, and the heading says which.
- **Materials** and **Subbies**: from the job lines (estimated in Forecast, actual in Actual: the typed Act mat and Act sub, not the Ascora figures). Workshop stock counts as
  materials for the month it was bought.
- **Gross margin** and **GM %**: revenue less labour, materials and subbies, before any overhead, and that margin as a
  percentage of revenue. With no revenue there is no percentage.
- **Breakeven**: labour plus allocated overhead plus materials plus subbies.
- **Position**: revenue less breakeven. Green is above breakeven, red is below.

Hover a money cell to see which job lines are behind it.

## A department's job types

Click a department's name (or tab to it and press Enter) to open its job types as indented rows under it; click again to
fold them. It works the same on a phone: tap the name, and scroll the table sideways inside its card. Each table opens on
its own, uses the same months as the department line and stays open while the figures refresh. The Unassigned row opens
too, showing which types sent lines there.

A job type row shows the figures that belong to that type alone:

- **Revenue**, **Hours on jobs**, **Materials** and **Subbies**: from the lines whose own job type it is, on the same basis
  as the department line.
- **Hours costed**: its billable hours, the hours on its own jobs plus its share of the department's billable hours that
  nobody booked. That share follows each type's hours on jobs (or its revenue when no hours are booked).
- **Cost of delivery labour**, **Gross margin** and **GM %**: the department's labour shared by hours costed, then the
  margin as above.

The job types always add up to the department line, to the cent. The screen shows each figure rounded (whole dollars,
hours to one decimal), so adding up the rows as shown can differ from the department line by a dollar (or a tenth of an
hour); the figures behind them agree. When some lines have no job type, or a cent of rounding is left over, an
**Other / no job type** row holds it so the rows still add up.

**Headcount**, **Monthly billable hours**, the **Hours gap**, the **% of billable hours**, the **Allocated overhead**,
**Breakeven** and **Position** show a dash on a job type. People and capacity are set per department, not per job type, so
there is no honest split of them, and the overhead, breakeven and position depend on that share. Read them on the
department line.

## Why a job sits in Unassigned

A line reports under its own job type, and each job type belongs to a department in Settings. A section with no job
type of its own (or only the setup wizard's section kind) reports under its project's type, as the invoicing schedule's
Job type filter counts it. A line shows in Unassigned when it has no job type, when its type is Projects (a parent-only type: the sections carry the work), or when its type
has not been placed in a department yet. The note under the tables lists those lines. To fix it, set the job's type in
Ascora (a job only in the tracker takes it in its job window), or ask a group admin to place the type in a department.

## The labour rate box

A group admin or the branch's admin sees a rate box at the top. It sets the branch's labour rate per hour, which the
tracker uses to turn hours into dollars on every line that has hours and no typed figure. Changing it re-rates those lines
from now on; months already closed keep their stamped rate.

## If you only see hours

Positions need the Financials view, because the overhead and the departments live there. Without it you see the headcount,
billable hours, hours on jobs and the gap in one Unassigned row, with no money. Ask a finance admin if you need the full
tables.

## Related

- [The invoicing schedule](?help=tracker-invoicing)
- [Labour hours and the branch rate](?help=tracker-labour)
- [Financials settings: departments and overhead](?help=tracker-financials-settings)
`,Mn=`---
keys:
  - tracker/invoicing/stock
title: Stock materials
chain: Budget Tracker, Invoicing, Stock materials
tool: tracker
views:
  - invoicing
ask: a finance admin
reviewed: v3.89
sources:
  - src/modules/tracker-invoicing/stock.js
  - src/modules/tracker/inv-model.js
  - src/modules/tracker/inv-extras.js
---
# Stock materials

Stock materials is workshop stock: materials ordered for the shelf against no job. Without it, that spend would be
missing from the branch's costs. The tab uses the same branch and months as the schedule, and closed months are locked
here too (a padlock beside the month).

## Keying stock

There is one row per supplier. Under each month, type the order value; beside it, **Actual** is what was actually spent
that month. With several months on screen, Actual shows only while the schedule's Actual column is on. **FY total** and
**FY actual** add up the financial year, and the Total row adds up the suppliers.

To start a new row, pick a supplier in **+ Add supplier...**, then key its order value for a month. An admin can type a
new supplier's name to add it to the list.

An empty cell is blank and stays out of the totals; a typed nought is a real nought and is kept. A view only member sees
the figures without boxes.

## The Ascora figures

Beside the typed figures, each month has an **Ascora** column, read from Ascora every night. It is every supplier invoice
line in Ascora that has no job number on it, for that supplier and month, from 1 July 2026. Every such line counts, so a
supplier invoice someone forgot to put a job number on shows here as stock. Put the job number on the invoice in Ascora
and the line moves to that job after the next nightly run. Stock figures are fixed in Ascora, not here.

- The figure counts accepted invoices only, with credits taken off. Invoices not yet accepted in Ascora are not in the
  figure: hover a figure to see the not yet accepted part and how many invoice lines are behind it.
- Select a figure to list the invoices behind it: the date, the invoice number, the description and the amount, with
  credits and invoices not yet accepted marked. **Close** puts the list away.
- **FY Ascora** adds up the financial year for the supplier, and the Total row adds up every supplier, as the typed
  columns do.
- A supplier with Ascora stock lines in the year gets a row even when nobody has typed anything for it. Such a row is in
  italics and comes from Ascora alone: nothing is added to the supplier list or saved until you type into it. Typing
  into it starts a typed row when the supplier is already on the supplier list; when it is not, the save is refused
  ("Not saved") until an admin adds the supplier with **+ Add supplier...** first.
- A supplier is matched to its typed row by name, ignoring capitals and extra spaces, so one supplier never has two rows.
- Lines with no supplier on the invoice share one row at the bottom, **No supplier on the invoice**. It cannot be typed
  into.
- Each branch shows its own figures; ACT and NSW are never added together.

Everyone who can see this tab sees the Ascora figures.

## When the figures are not there

The caption under the table says where the Ascora figures start and when they were last read (as at). When the last
nightly read is more than 36 hours old, the as at date is marked in amber: the figures may be out of date. Before the
feed has run for the first time the Ascora cells show a dash and the tooltip says the feed has not loaded yet. When the
figures cannot be read they show **unavailable**: they are missing, not zero. Reload the page to try again.

## How it counts

The heading shows the month to date actual and the year's ordered and actual totals, from the typed figures. The typed
actual spend of each month on screen counts as materials on the On track tab, in its own Workshop stock row. The Ascora figures sit
beside the typed ones and change nothing else: not the typed cells, not the totals of the typed columns and not On
track. A later release will use the Ascora figure as the Actual, once finance has compared the two for a month.

## Related

- [On track](?help=tracker-invoicing-ontrack)
- [The invoicing schedule](?help=tracker-invoicing)
`,_n=`---
keys:
  - tracker/invoicing
title: The invoicing schedule
chain: Budget Tracker, Invoicing, Schedule
tool: tracker
views:
  - invoicing
ask: a finance admin
reviewed: v3.87
sources:
  - src/modules/tracker-invoicing/index.js
  - src/modules/tracker-invoicing/schedule.js
  - src/modules/tracker-invoicing/metrics.js
  - src/modules/tracker-invoicing/cards.js
  - src/modules/tracker/columns.js
  - src/modules/tracker/exports.js
  - src/modules/tracker/inv-materials.js
  - src/modules/tracker/inv-fcheck.js
---
# The invoicing schedule

The schedule is one row per job and one group of columns per month. Each month, the PM forecasts what the job will claim
and what it will cost; an admin later keys what was actually invoiced and spent. The forecast claims, summed across the
jobs, are the branch's revenue forecast in the Monthly tracker, so keeping the schedule current is keeping the forecast
current.

## Choosing the branch and the months

Across the top: the branch (NSW or ACT; a branch member sees their own), the arrows to step back and forward a month,
and the months box: 1 to 6 months, This FY, or Custom. With one month on screen you get every column for that month; with
several, each month is its own bordered group.

The schedule opens with the months a year either side of today and fetches more as you step through. **Load all months**
fetches every month the branch has; **Show the window** goes back to the usual range.

Projects open collapsed, one row each with the project's totals. Click the arrow beside a project to see its sections and
variations, or use **Expand all** and **Collapse all**. Click a job's name to open [the job window](?help=tracker-job).

## Typing a forecast or an actual

Type a dollar figure, a short form such as 8.5k, or a percentage of the quoted value (10%). The percentage always shows
under the dollars. Editors type the forecast, the estimated costs and the hours in open months; admins also key the
actual claim, the actual costs and the actual hours, and set the claim status. The caption under the grid says what you
can do. Job, Quoted and Invoiced stay frozen on the left while the months scroll.

## Filters and search

**Filters** opens the drawer. The filters are Claim status, PM, Job type, Client, Claim date and Job status, plus
**Show archived** (archived jobs are greyed and read-only). The search box finds a job name, number, client or
section label. Each active filter shows as a chip you can remove with its cross. A project shows if it or any of its
lines matches, and then all its lines show for context.

The **Job type** filter counts each section under its own job type: a project whose sections carry different types
shows under each of them, with only the matching sections' figures in the row and the totals. A section with no type
of its own counts under its project's type. Picking every type in turn adds up to the unfiltered total exactly. So do
the variance totals (Claim var, Mat. var, Lab. var): each adds up the lines that have both an estimate and an actual,
and a collapsed project shows its lines' variances added together.

## Choosing columns

The drawer's Columns section has **View**, a set of presets: PM view, Admin claim view, Cost view and Everything. Tick or
untick single columns below it, and the view becomes Custom. The chips beside the search (Claim, Materials, Labour,
Subbies, Margin) switch a whole group on or off. The Ascora columns are listed under **From Ascora (read-only)**; choosing a View puts them back to their defaults. With several months on screen, Forecast is always shown and cannot be
unticked. **Reset my view** puts every display choice back to its default.

Your columns, sort, filters and months follow you to any device you sign in on.

## Material cost from Ascora

Each job on the invoicing schedule shows its material cost read from Ascora. **Material actual (Ascora)** is every
supplier invoice in Ascora tagged to the job, for the job's whole life, with credits taken off. It is on by default.
Two more columns are in the column picker, off by default: **Not yet accepted** (supplier invoices on the job that are
not yet accepted in Ascora; they are not in Material actual) and **Committed (open orders)** (what is still to come on
open purchase orders raised from 1 July 2026: each order's total less what the suppliers have invoiced against it; it is
shown beside Material actual and never added into it). With several months on screen, **Ascora cost** in the picker adds
a read-only figure to each month, beside Act mat and Act sub, from July 2026 on.

What it includes and what it leaves out:

- Only jobs on the invoicing schedule, with their sections and variations. Supplier cost on a job that is not on the
  schedule is not loaded. Add the job to the schedule and its cost appears the morning after.
- A job's invoices are counted for its whole life. Orders, stock and the monthly figures start at 1 July 2026, so for
  an older job the months do not add up to the whole-life figure: the job window's **Before July 2026** line is the
  difference.
- Ascora's supplier invoices hold materials and subcontractors alike, so the figure includes subcontractors. Compare it
  with Act mat plus Act sub, never with Act mat alone.
- It includes inter-company charges: what ACT charges NSW at cost, put through Ascora as a supplier invoice, is in the
  NSW job's figure. Any inter-company part shows as a small **IC** mark; hold the pointer on it for the amount. ACT and
  NSW figures are never added together: a total of jobs from both branches shows no sum and says why.

How a line finds its job: each supplier invoice line carries the Ascora job number it was entered against. It lands on
the tracker row with the same number, in the same branch. A section number the tracker does not hold (the job's
number with .02 on the end, say, when the tracker has only the job) counts on the job above it, marked "from an Ascora section not in the
tracker". A line with no job number is stock and shows in [Stock materials](?help=tracker-invoicing-stock) instead. The
figure is only as good as the job number on each supplier invoice in Ascora.

A cell with no supplier invoices and no orders shows a dash, not a nought; for a job just added the tooltip says its
Ascora cost appears after tonight's run. If the figures cannot be read, the cell says "unavailable" rather than showing
part of a figure.

The figures are read from Ascora every night. The column headers' tooltips and the foot of the job window say when they
were read ("as at" a date and time). If the last read is more than 36 hours old, the headers and the job window carry an
amber "as at" mark. If the feed has not run at all, the cells show a dash and the tooltip says so.

Open a job (click its name) for its **Materials (Ascora)** section: the three figures, the inter-company part, the
typed Act mat plus Act sub for all months and the difference, then the figures by section, by month, by supplier, the
invoices and the orders. Under Committed it says: "Counts open orders raised from 1 July 2026. Orders raised earlier are
not counted or listed here: see Ascora." In the invoice list, an invoice bought on an order raised before 1 July 2026
shows its order number with the mark "earlier order". Under the orders, when there are any, one line says how many
invoice lines were bought on orders raised before 1 July 2026: "They are in Material actual; those orders are not in
Committed." So an invoice against an old order never looks like an order gone missing.

Nothing here is typed or changed in the tracker: to correct a figure, fix the supplier invoice or the order in Ascora,
and the tracker shows it the next morning. What you type in Act mat and Act sub is unchanged, and no tile, margin, On
track figure or other column uses the Ascora figures yet. **Export this view** carries an Ascora column when it is on
screen; **Export all data** does not carry them.

## Check forecast

A line the nightly Ascora run or Claude added with an even spread, or whose value changed in Ascora, shows an amber
**Check forecast** chip after its name; hover it for the reason. A project's row counts its lines to check. Above the
grid, **N forecasts to check** opens the first of them. Open the line and press **Confirm forecast** once the months
are right ([the job window](?help=tracker-job)).

## Archived jobs

An archived job's invoiced claims still count, each in its month with its costs; its uninvoiced months count nothing.
Hidden ones show as an **Archived jobs (not listed)** line above the total. Quoted and the project count stay live.

## The tiles and Metrics

The strip above the grid shows **Forecast to invoice**, **Invoiced**, **Ready to invoice** and **Forecast complete**
(the share of quoted value forecast across all months). **Metrics** opens more: the forecast and actual margins, the
number of projects, and a tile per claim status with the value sitting at it. A tile says "loading", "unavailable" or
"nothing in this branch and range" rather than showing a misleading nought.

## Exporting

**Export all data** in the bar downloads every figure for the months loaded; **Export this view** downloads exactly the
columns on screen. For every month the branch has, press **Load all months** first. The file's first line says which
range it holds. Exports ask the export log first; once the Export area is switched on, a person without the Export
right gets "Nothing was exported" and no file.

## On a phone

Under a narrow width the grid becomes a list of cards for the month on screen: each job shows Quoted, Forecast, Actual
and Status, with its sections inside. **Mine** shows your own jobs, **All** shows everyone's, and **+ Add job** is there
if you can add jobs. A forecast or status changed on a card is the same change as on the grid.

## Automations on the schedule

A change you make here can start an automation: a claim's status changing (for example to Ready to invoice), a
claim's forecast or actual changing, a month being closed or reopened, or a job's status changing. Someone with the
Automations view builds these, for example "when a claim is Ready to invoice, tell the Invoicing space in Chat". Your
save never waits for them and never fails because of them. A big import sends one summary, not one message per line.
See [Automations](?help=automations) and [Chat messages from automations](?help=automations-chat).

## Related

- [Job statuses and claim statuses](?help=tracker-statuses)
- [Labour hours and the branch rate](?help=tracker-labour)
- [Adding a job](?help=tracker-add-job)
- [On track](?help=tracker-invoicing-ontrack)
- [Stock materials](?help=tracker-invoicing-stock)
`,Rn=`---
keys:
  - tracker/job
title: The job window
chain: Budget Tracker, Invoicing, The job window
tool: tracker
views:
  - invoicing
ask: a finance admin
reviewed: v3.87
sources:
  - src/modules/tracker/dialogs/job-modal.js
  - src/modules/tracker-invoicing/schedule.js
  - src/modules/tracker/loaders.js
  - src/modules/tracker/inv-fcheck.js
---
# The job window

The job window is everything the tracker holds about one job: its details, every month that has data, its sections and
variations, and the controls to renumber, archive or delete it (renumber and delete are an admin's; an editor who works
on the invoicing schedule can archive and restore the jobs in their own branch). Click a job's name (or a section's label) in the
invoicing schedule to open it; it also opens after you create or import a job. **Close** returns to the schedule. The
heading names the job, its number, customer and branch, and the project it belongs to, if any.

**Expand** makes the window fill the screen, so all the month columns fit; **Restore size** puts it back. The window
remembers your choice the next time you open a job.

## The details

**Job name**, **Customer**, **Sync BA PM**, **Sync BA Tech**, **Job type**, **Invoice day**, **Quoted $** (called
**Base scope quoted $** on a project with sections), **Job status** and **Job number**. A top-level job also has
**Job value $**, **PO value $** and **PO month**. An admin edits these, and can pick **Add new** in a list to add a name;
a change saves when you leave the field. Everyone else sees them read-only, with the status as a coloured pill.

On a section or variation the PM and Tech belong to the parent project: they show the project's names, read-only, with
a note saying where they are set. A PM or Tech change on the project moves to all its sections and variations.

The line under the details shows the invoiced to date (for a project, its quoted and invoiced totals) and the share
forecast.

## Where the job type comes from

A job or section that is in Ascora takes its job type from Ascora. The tracker matches it by job number and branch once
a day, and the window shows the type read-only with "from Ascora" under it. To change it, change the job type in Ascora;
the tracker picks it up at the next daily match. A job that is only in the tracker keeps an editable picker.

If the type looks wrong, check the job in Ascora first. A tracker job number that differs from Ascora's never matches:
fix it with **Change**. If Ascora calls a job with no sections Projects, the tracker keeps its own type until Ascora is
fixed.

## The months

One row per month that has data: **Forecast $**, **Actual $**, estimated and actual materials, subbies, hours and labour,
the **Margin** (claim less materials, subbies and labour; the actual margin shows under it), the **Claim status** and
**Notes**.

- Money cells take a plain amount, a short form such as 8.5k, or a percentage of the quoted value; the percentage shows
  under the figure.
- Hours go in the hours columns and the labour dollars follow at the branch rate. A dollar figure typed over the hours
  stands until you clear it. See [labour hours](?help=tracker-labour).
- Each month says **OPEN** or **CLOSED**. An editor can change the forecast side of an open month; an admin can change
  the actual side and any month, and can click OPEN or CLOSED to close or reopen it. Each cell saves as you leave it.

To start a new month, pick the month and year under the table and press **+ Add month**.

## Materials (Ascora)

Under the months, **Materials (Ascora)** shows the job's supplier invoices and purchase orders as Ascora holds them, read
nightly: Material actual, Not yet accepted and Committed (open orders), with the typed Act mat plus Act sub beside them
and the difference, then the figures by section, by month (one Before July 2026 figure, then each month), by supplier,
the invoices and the orders. Nothing in it can be edited: fix a figure in Ascora. See
[the invoicing schedule](?help=tracker-invoicing) for what the figures mean.

## Sections and variations

A project's window lists its sections and variations; click one to open it. The line beside them says whether they
foot to the job value.

Under the months, **Add line** adds a **Variation** or a **Section** with the next number. Give it a label, a quoted
value (for a section, a type) and a schedule that forecasts it in full. An admin, or an editor in their own branch, can
add one. Only an admin can turn a single-section job into a sectioned one: its base scope and months move into a Base
scope section first.

You can also ask [Claude](?help=shell-claude) to add a section or variation, or a month to a line or to every section
of a job: for example "add V01 and V02 to the Civic Library job". It shows a preview of the lines, their months and
the job's total before and after, and writes nothing until you say yes. The same people can do it as with **Add line**.

## Forecast to check

A line added by the nightly Ascora run, or by Claude without months, has its value spread evenly over the job's
remaining open months and shows a **Forecast to check** banner above the months saying who added it and when. A line
whose value changed or was cancelled in Ascora shows one too. Check the months (or the value), change them if needed,
then press **Confirm forecast**: the banner and the schedule's **Check forecast** chip go. Editing a month does not
confirm it. An admin, or an editor in the line's own branch, can confirm. A project's section list shows the chip
beside each section still to check.

## Changing the job number

An admin sees **Change** beside the job number. It shows how many month lines and sections move with it, can renumber
the sections to match, and moves everything in one go.

## Archive and delete

At the foot of the window:

- **Archive project** (or section): hides it and its sections from the schedule and keeps all its history. Undo it any
  time: tick **Show archived** in the schedule's filters, open the job and press **Restore**. An admin can archive any
  job; an editor who works on the invoicing schedule can archive and restore the jobs in their own branch. While a job is
  archived, its invoiced claims still count in their months; its uninvoiced months do not. A job with
  invoiced claims in a closed month (closed in the Monthly report, or locked on the schedule) is an admin's to archive or
  restore: an editor is told so and asked to get an admin to do it.
- **Delete permanently** (an admin only): irreversible, and takes the sections and every month line with it. It lists what would be
  destroyed and asks you to type the job number. A job with invoiced history, typed actuals, actual materials or notes
  is blocked: archive it instead. Tick the box that unblocks it only if you truly mean to destroy that history.

## Related

- [Labour hours and the branch rate](?help=tracker-labour)
- [Job statuses and claim statuses](?help=tracker-statuses)
- [Lists: job types and PMs](?help=shell-users-lists)
`,Pn=`---
keys:
title: Labour hours and the branch rate
chain: Budget Tracker, Labour
tool: tracker
views:
  - invoicing
ask: a finance admin
reviewed: v3.89
sources:
  - src/modules/tracker/inv-model.js
  - src/modules/tracker/inv-data.js
---
# Labour hours and the branch rate

Labour on the invoicing schedule is counted in hours. You type the hours a job takes in a month, and the tracker turns
them into dollars at the branch's labour rate. Keeping hours rather than dollars means every line is costed the same way,
and On track can compare the hours booked on jobs with the hours your people have.

## The four labour columns

Each month has an estimate side and an actual side, and each side has an hours column beside its dollar column:

- **Est. hrs** and **Est. lab.**: the hours the PM expects the job to take that month, and their cost. The PM (any
  editor) types these in an open month.
- **Actual hrs** and **Actual lab.**: the hours actually worked on the job, and their cost. An admin keys these.
- **Lab. var**: actual labour less estimated labour. Red means the job used more labour than estimated.

With several months on screen the same columns are called Est hrs, Est lab, Act hrs and Act lab. Turn them on with the
Labour chip, or in Filters, then Columns.

## Typing hours

Type a number of hours (8, 8h or 7.5 hrs) in an hours column, and the dollar column fills in at the branch rate. You can
also type 8h straight into a dollar column: it is taken as hours for its twin. Hours can never be a percentage or below
nought, and the cell tells you so if you try.

Under each labour figure a small line says what it is: the hours and the rate it was costed at, or "lump sum (no hours)"
when there are dollars and no hours.

## Typing a dollar figure instead

Sometimes a figure is known in dollars, not hours. Type it in the dollar column and it stands as typed. Where it sits
over hours, the line says "typed", with the hours and what they would have cost, so you can see the difference. A typed
figure stays until you clear it or new hours are entered, because the newer entry wins. If you type a figure that is
exactly the hours at the rate, it is treated as derived again.

## The branch rate

Each branch has one labour rate per hour. A group admin or the branch's admin sets it in the rate box on the On track
tab, and the caption under the schedule shows the current rate. A new rate re-costs every line that has hours and no
typed figure. A closed month keeps the rate it was closed with, so a past month's cost never moves.

## Actual hours from Ascora

Actual hours start in Ascora's timesheets. There are two ways in:

1. An admin keys them from the Ascora Job Actuals report, as for actual materials.
2. You ask Claude, through the SyncOS connector, to read the month to date from Ascora. Claude proposes the hours
  job by job and shows you a preview first. Changes that would replace a typed figure are listed first. Nothing is
  written until you say yes.

Claude writes hours, never Ascora's own dollar cost. The tracker then costs them at the branch rate, exactly as if you
had typed them. Claude changes only months that already have a line on the job: add the month in the app first. A job
whose sections are separate lines is left to you to key by hand, and Claude says why. Claude works as you, so it can
change only what you could change yourself.

## Where hours show up

Hours feed the job's margin (Margin fc and Margin act), the On track tables (hours on jobs against billable hours), and
the hours by month line under the On track chart. Labour on a closed month is part of that month's figures for good.

## Related

- [The invoicing schedule](?help=tracker-invoicing)
- [On track and the rate box](?help=tracker-invoicing-ontrack)
- [Using Claude with SyncOS](?help=shell-claude)
- [The job window](?help=tracker-job)
`,Ln=`---
keys:
  - tracker/monthly
title: The Monthly tracker
chain: Budget Tracker, Monthly tracker
tool: tracker
views:
  - monthly
ask: a finance admin
reviewed: v3.87
sources:
  - src/modules/tracker-monthly/index.js
  - src/modules/tracker-monthly/tracker-monthly.css
  - src/modules/tracker/model-monthly.js
  - src/modules/tracker/controls.js
---
# The Monthly tracker

The Monthly tracker is the monthly report for one entity and one financial year: what was planned, what happened (or
is forecast to happen), and the difference, month by month. Pick the **Entity** and the **Year** in the bar above the
tabs, as on the Budget tab. In the view's own bar, **Month | YTD** switches every figure between the month on its own
and the year to date (the choice lasts while the page is open), and **Print** makes the two-page board pack copy.

## The three blocks

The table has three blocks with the same twelve month columns and an FY column. Each month's heading says
**actual** (the month is closed on Financials), **forecast** (not closed yet) or, on Group, **part actual** (closed in
one branch only).

**Plan**
- **Opening backlog**: the opening backlog set for July; each later month opens with the plan's closing backlog of
  the month before.
- **New orders**: the plan's bookings. It equals plan revenue unless someone has typed a figure.
- **Revenue**: the Budget tab's revenue target spread over last year's monthly shape, unless typed.
- **Cost of sales**, **Operating expenses**, **Other income**: the stored FY budget. A month with no budget stored
  shows a dash and **budget not loaded**, and so do its gross margin, net profit and their percentages. Nothing is
  guessed from last year. Until Rowan's budget is loaded, finance may put in an interim top-down plan; its figures are
  marked **interim, pending Rowan** and are replaced when the budget is loaded.
- **Gross margin** (revenue less cost of sales), **Gross margin %** (of revenue), **Net profit** (gross margin less
  operating expenses plus other income), **Net profit %** (of revenue plus other income).
- **Closing backlog**: opening plus new orders less revenue.

**Actual / Forecast**
- **Opening backlog**: typed by a person for July (the anchor), with the work in hand check in the line under the
  tiles; every later month starts from the month before.
- **New orders**: from Ascora, read every night, unless typed (the rules are below).
- **Revenue from opening backlog**, **Revenue from new orders**, **Revenue inter-company**: the revenue split, from
  the invoicing schedule (below). Read only.
- **Not yet booked**: for each open month from next month on, the revenue still to win to reach the plan: plan revenue
  less the work booked on the invoicing schedule for that month, never below zero. The current month and closed months
  have none, and a typed forecast replaces it.
- **Not on the schedule (difference)**: what the rows above do not explain of the month's trading revenue. For a
  closed month it is the difference to Xero; for an open month the difference to the forecast used.
- **Trading revenue**: for a closed month, the Xero figure stored at the close (an admin may correct it); for an open
  month, the work booked on the invoicing schedule plus Not yet booked, unless a forecast is typed. The rows above add
  up to it.
- **Cost of sales**: for a closed month, Xero's; for an open month, the forecast (below), unless typed.
- **Gross margin**, **Gross margin %**, **Closing backlog**.
- **Other income** (open months forecast, unless typed), **Total revenue** (trading revenue plus other income).
- **Operating expenses** (open months forecast, unless typed).
- **Net profit**, **Net profit %**.

**Variance to plan**: one row each for opening backlog, new orders, revenue, cost of sales, gross margin, operating
expenses, other income, net profit and closing backlog. A month still on **budget not loaded** shows no variance for
the cost rows, gross margin and net profit.

Costs are shown as positive figures in all three blocks.

A month's **Gross margin %** and **Net profit %** show a dash with **revenue too small** when the month's revenue is
under 10% of its plan revenue (or there is no plan revenue): a percentage of a tiny figure says nothing. The FY and year
to date percentages always show, unless revenue is zero or below.

## Positive is good

Every variance reads the same way: **positive is favourable, negative is unfavourable**, whatever the row.
- Revenue: plan 500,000, actual 520,000: the variance is **+20,000** (more revenue than planned).
- Cost of sales: plan 400,000, actual 430,000: the variance is **-30,000** (more cost than planned, so it is shown as
  unfavourable even though the cost figure went up).

The year to date variance is the year to date actual less the year to date plan (for a cost row, the other way round),
which is the same as adding up the months' variances.

## Cost of sales includes job labour

Cost of sales is Xero's cost of sales, which includes the labour booked to jobs (since July 2026). It is not materials
only, so gross margin % is lower than a materials-only margin would be. Last year (FY26) kept job labour in operating
expenses, which is why the plan's cost lines are never filled from last year's margins: they would look badly over on
cost of sales and well under on operating expenses for no reason but the change of basis.

## How open months are forecast

A month that is not closed yet takes its revenue from the work booked on the invoicing schedule. From next month on,
where that is less than the plan, the gap is shown as **Not yet booked** and added, so the forecast reaches the plan and
the report shows how much is still to win. A typed forecast replaces both. New orders for such a month still default to
the revenue used, so the backlog does not drop because of the top-up. The month's other lines are worked from the
**last three closed months** of the year (fewer if fewer are closed), applied to the whole forecast revenue:
- **Cost of sales** at those months' gross margin %: their gross margin added up, over their revenue added up;
- **Operating expenses** and **Other income** at those months' average.

The caption under the block names the months used, the gross margin % and the operating expenses a month. With no
closed month yet, an open month uses the plan's own ratio and figures instead, and says so.

A one-off cost in those three months (an insurance premium, say) is carried into every forecast month until you type
over it. To override a month, type the figure into its cell; it carries the typed mark. Clear the cell to go back to
the run rate. A typed forecast on a month that has since closed is not used: the actual stands, and the cell says so.

## The revenue split

The split is worked from the invoicing schedule and the Ascora bookings, job by job:
- a job created during the year (nothing booked before 1 July) is all **revenue from new orders**;
- a job from before the year is **revenue from the opening backlog** until it has claimed what it had left on 1 July;
  its claims after that are revenue from new orders;
- a variation or a new section on an old job is not looked at on its own: the job's claims count against the opening
  backlog first, and once that is used up, the rest (which is where the variation's money goes) is new orders;
- a Time and Materials job from before the year behaves the same way;
- a job for another Synchronous company is **inter-company**, all of it;
- revenue from the opening backlog can never be more than the jobs had left.

It is **schedule based**: a claim that was never entered on the invoicing schedule (many early FY27 invoices, most
inter-company invoices) is not in any bucket; it is in the **Not on the schedule** line, never hidden. The caption
gives **Schedule covers N% of trading revenue**, in amber below 80%. A closed month's split is worked again from the
schedule each time the page opens, so an edit to an old claim can move it; its trading revenue, frozen at the close,
does not move.

The split's opening remainders come from the schedule and Ascora; the Opening backlog figure is the one a person set.
They are not forced to agree.

## Who can change which figure

- **Opening backlog**, **New orders** and the **Revenue forecast**: an editor or admin with the Monthly view and the
  entity in scope; a closed month's New orders as before.
- **Plan revenue** and **plan New orders**: an editor or admin with the Monthly view and the entity in scope; a closed
  month's by finance only (below).
- **Plan cost of sales**, **operating expenses** and **other income**: finance only, closed months included.
- **Forecast cost of sales**, **operating expenses** and **other income**: an editor or admin with the Monthly view and
  the entity in scope, open months only (a closed month's actual stands).
- **A closed month's trading revenue**: an admin (a correction).

**Finance** means an admin with group scope and the Financials view (today Tom and Rowan). Everyone else sees the plan
cost lines and a closed month's plan as figures with nothing to type.

Type into a box and press Enter or Tab; the totals, blocks and charts follow at once. Edits save as you go. If a
colleague changed the same figure first you are told and the screen shows theirs ("Someone else changed that figure:
not saved"). Year to date view is read only: switch to Month to type. Group adds ACT and NSW and has nothing to type;
a Group month shows a dash until both branches have it.

## Claude

Claude can read the whole report, with each figure marked typed, automatic, stored, run rate or plan, and can change
these figures for you through the connector: the opening backlog, new orders, the plan (revenue, new orders and, for
finance, cost of sales, operating expenses and other income), the forecasts and a closed month's actual. It shows a
preview of every change and what it replaces, closed months first, and writes only after your yes
([Using Claude with SyncOS](?help=shell-claude)). Finance can ask Claude to load the FY budget for an entity in one go.
The assistant behind the **Ask** button can read the report and propose changes; a change saves only when you press
**Apply** on its card ([Asking the assistant](?help=shell-assistant)).

## The charts

Three small charts sit under the table, with one legend above them: **Cumulative bookings**, **Cumulative revenue**
and **Closing backlog**. In each, the plan is a dashed line, the actual a solid line with round markers, and the forecast a dotted line. The actual
runs to the last closed month and the forecast carries on from there to June. Each chart has a scale on its left (in
thousands or millions) and the months along the bottom. Each caption gives the year-end plan and the actual plus
forecast, and says how much of the forecast revenue is not yet booked. Hover over a point for its month and figure.

## Printing

**Print** lays the report out on two A4 landscape pages, in Month or YTD as it is on screen: page one the three blocks,
page two the charts and the notes, with a header band (entity, year, the view, the date and the closed months) and a
footer with the date and your name. Nothing you could type is printed as a box: every cell prints its figure in whole
dollars, and a blank prints as a hyphen. Small footnote letters say where a figure came from, explained under the
table: **t** typed, **d** default, **s** stored budget, **i** interim, pending Rowan, **r** run rate, **p** plan standing
in, **n** budget not loaded (a row with no budget at all says so beside its name instead). Unfavourable variances print
with a minus sign, so they read without colour. Print to PDF for the board pack.

## Checks beside the figures

- **Ties to the schedule**: under a closed month's trading revenue, for one branch, the stored figure is compared with
  the claims marked invoiced or complete on the invoicing schedule for that month. A difference is shown.
- **Xero now differs**: when a later Xero export is checked against a closed month, any difference is shown under it;
  the stored figure stands. To take the new figure, reopen the month on Financials, import it again and close it.
- **Does not reconcile**: the stored month's sections do not add up to its net profit. Ask a finance admin.
- **Work in hand**: in the line under the tiles, quoted less invoiced on the branch's live jobs now; amber (and this
  month's closing backlog cell with it) when this month's closing backlog differs from it by more than 10%.

## The New orders rules

A new job counts in the month Ascora says it was created; growth on an existing job (a variation, a section added)
when it is seen, and a value lowered or a section deleted as a reduction. A cancelled job counts for nothing, taken off
in the month it is cancelled; Time and Materials jobs grow as they are charged. Inter-company jobs count and are shown;
internal jobs (billed to the branch's own company) do not. A change seen after its month was closed counts in the next
open month. Hover over a figure for its parts.

## FY26

FY26 keeps its built-in figures from Xero, every month actual, in the same blocks. No cost plan was kept for FY26, so
its plan cost lines and their variances show a dash. There is no split for FY26.

## While figures load

Cells waiting for the schedule, the closed months, the run rate or the split show a mark; if they cannot be read the
captions say so and typed figures are used. No stand-in figure is drawn.

## Clear month edits

**Clear month edits** removes every typed figure on the entity and year on screen, after asking. Typed revenue actuals
are kept unless an admin clears. A stored cost budget is not touched (clear those cells one by one, or ask Claude). It
is not offered on Group.

## Phone

On a phone you see the tiles and a read-only list of the rows; type figures and print from a laptop.
`,Wn=`---
keys:
title: Job statuses and claim statuses
chain: Budget Tracker, Statuses
tool: tracker
views:
  - invoicing
ask: a finance admin
reviewed: v3.93
sources:
  - src/modules/tracker/dialogs/lookups.js
  - src/modules/tracker/inv-data.js
  - src/modules/tracker/inv-model.js
---
# Job statuses and claim statuses

The tracker has two kinds of status, and they answer different questions. A **job status** says where the whole job is:
is it being quoted, under way, finished or paused? A **claim status** says where one month's claim on one line is: is it
only a forecast, is it ready for an invoice, has it been invoiced? A job has one job status; it has a claim status for
every month it has a line.

## Claim statuses

The claim statuses, in their usual order:

- **No claim**: nothing will be claimed on this line this month.
- **Forecast**: the PM expects to claim the forecast figure. This is where a month starts.
- **Ready to invoice**: the work is done and the PM is asking an admin to raise the invoice in Ascora. It is not
  revenue yet, so it does not count toward Invoiced.
- **Invoiced**: the invoice has been raised and the admin has keyed the actual claim. This counts as invoiced.
- **Complete**: the whole job is finished, not only this line's claim. An admin status that also counts as invoiced.

Only a status that counts as invoiced adds a line's actual claim to the Invoiced tile and to Inv'd $ and Inv'd %. The
Actual $ column shows every actual typed, whatever its status, so the two can differ while a line waits at Ready.

## Who can set a claim status

The Claim status column on the schedule is a drop-down when you may change it.

- A PM or any editor can choose No claim, Forecast or Ready to invoice on their lines, in an open month.
- An admin can choose any status, including Invoiced and Complete, and can change a closed month.
- With several months on screen the claim status is shown but not editable: switch to one month to change it.
- An archived job is read-only. Restore it first in its job window.

An editor whose line an admin has already marked Invoiced still sees that status; they just cannot choose it.

## Job statuses

The job statuses are **Quoting**, **In Progress**, **Completed** and **On Hold**. An admin sets the job status in the
Job status column of the schedule or in the job window; everyone else sees it as a label. Use the Job status filter in
the Filters drawer to see, say, only the jobs in progress.

## Where the lists come from

Both lists are kept in Users, then Lists, as Line statuses and Job statuses. A group admin can add a status, rename one
(every line that uses it follows), change the order, or delete one nobody uses. Each claim status there also carries two
switches: **counts-invoiced**, which decides whether it adds to Invoiced, and **admin-only**, which keeps it off an
editor's drop-down. The statuses above are the starting set; your lists may have more.

## Seeing the money at each status

Open **Metrics** above the schedule. There is a tile for each claim status in use, showing the value sitting at it (the
actual figure where one is keyed, else the forecast) and how many lines. The **Ready to invoice** tile in the strip is
the one to watch: it is work waiting for an invoice.

## A status change can notify someone

An automation can start when a claim's status changes from one status to another, or a job's status changes, and
send a Chat message, for example to the Invoicing space when a claim becomes Ready to invoice. Renaming a status on the
list is not a change of any claim: it starts nothing. See [Automations](?help=automations).

## Related

- [The invoicing schedule](?help=tracker-invoicing)
- [The job window](?help=tracker-job)
- [Lists](?help=shell-users-lists)
`,Dn=`---
keys:
title: The Budget Tracker
chain: Budget Tracker
tool: tracker
views:
ask: a finance admin
reviewed: v3.98
sources:
  - src/modules/tracker/index.js
  - src/modules/tracker/router.js
  - src/modules/tracker/markup.js
  - src/modules/tracker/saves-vs.js
---
# The Budget Tracker

The Budget Tracker is where the branches plan and track the money: the budget for each business unit, the month by
month tracker, the invoicing schedule every PM keeps for their jobs, and the P&L imported from Xero. It replaces the
forecasting spreadsheets, and everyone works on the same live figures, so what you type is what the next person sees.

## The four tabs

The tabs sit in the header once the tracker is open. You see only the tabs your account has been given.

- **Budget**: the business unit budget and, for those who hold OPEX, the operating expenses. See
  [Budget and OPEX](?help=tracker-budget).
- **Monthly tracker**: the year month by month, with the rows you can type into. See
  [the Monthly tracker](?help=tracker-monthly).
- **Invoicing schedule**: every job, every month: forecast claims, actuals, costs and hours. See
  [the invoicing schedule](?help=tracker-invoicing).
- **Financials**: the P&L from Xero, its tiles and the month close. See [Financials](?help=tracker-financials).

With no tab at all you start on Home and the tracker is left out of your menu. Ask a group admin for a view in Users.

## Who sees what

Three things decide what you can do. Your **views** decide which tabs you see. Your **level** decides whether you can
change things: a view only member reads, an editor types forecasts and estimates, an admin also keys the actuals, sets any
status and opens and closes months. Your **scope** is your branch (ACT or NSW) or the whole group: a branch member sees
and changes their own branch only, and the Group choice is not offered to them.

## The bar across the top

On Budget and Monthly tracker the bar holds **Entity** (Group, ACT, NSW) and **Year** (FY26 actual, then the plan years).
Invoicing and Financials have their own branch or entity choice, so the bar hides those two there.

- **Export all data** downloads every figure the screen holds as a CSV file.
- **Export this view** (Invoicing only) downloads just the columns you have on, in the order you see them.
- **Reset** (Budget view only) puts the growth, margin and revenue target assumptions of the entity on screen back to
  their defaults, for everyone. It asks first, and OPEX and the Monthly tracker are not touched.

## Open and closed months

Months lock so that a figure, once reported, stays put. On the invoicing schedule each month shows OPEN or CLOSED; an
admin closes a month when its claims are done, and after that an editor can no longer change it. An admin can reopen
it. The P&L has its own close in Financials, which a group admin does once the month's Xero file is in and every account
is mapped. The two are separate: closing one does not close the other.

If you try to change a closed month you get "Not saved, the month is closed. Ask an admin to reopen it."

## Saving and the sync chip

There is no Save button on the schedule. A figure saves when you leave the cell: a small mark shows while it is saving,
and an exclamation mark stays on the cell if it did not save, with the reason above the grid. Lost connections are
retried for you; a refusal is not, and the message says what to do.

On Budget and Monthly tracker the chip beside your name says **saving...**, **saved** or **NOT SAVED**. "NOT SAVED,
someone else saved first" means two people changed the same thing; the tracker shows you both and asks which to keep.
See [Someone else saved](?help=tracker-conflict). If you try to leave with work unsaved, the platform warns you first.

## Sharing what you see

The address in your browser follows the screen: the tab, the branch or entity, the months and an open job. Copy it and
send it, and the other person lands on the same screen. A link never widens anyone's access: a tab or branch they do not
hold is simply ignored. **Open** on a job in [Connections](?help=reports-graph) names the job but no branch: if you see
both branches the schedule moves to the job's own, and if your access does not show the job it says so and opens
nothing.

## Related

- [The invoicing schedule](?help=tracker-invoicing)
- [Job statuses and claim statuses](?help=tracker-statuses)
- [Labour hours and the branch rate](?help=tracker-labour)
- [Users: views, levels and scopes](?help=shell-users)
`,H=Object.freeze(["keys","views","sources"]),pe=Object.freeze(["title","chain","tool","ask","reviewed"]),Nn=Object.freeze(["stub"]),Bn=Object.freeze([...H,...pe,...Nn]),Fn=Object.freeze([...H,...pe]);class ue extends Error{constructor(a){super(a),this.name="HelpFormatError"}}const he="---",qn=/^([a-z]+):(?:[ \t]+(.*?))?[ \t]*$/,Un=/^ {2}- (\S.*?)[ \t]*$/;function zn(l,a){const o=`page ${a}`,n=(d,u)=>{throw new ue(`${o}: line ${d}: ${u}`)},h=String(l).replace(/\r\n?/g,`
`).split(`
`);h[0]!==he&&n(1,"the page must start with a front matter fence (---)");const c={};let t=1,i=null;for(;t<h.length;t++){const d=h[t],u=t+1;if(d===he)break;d.trim()===""&&n(u,"a blank line inside the front matter");const m=Un.exec(d);if(m){i||n(u,"a list item with no list field above it"),(/^-\s/.test(m[1])||/^[a-z]+:(\s|$)/.test(m[1]))&&n(u,"a nested list (one list level only)"),c[i].push(m[1]);continue}/^\s/.test(d)&&n(u,"an indented line that is not a two-space list item (one list level only)");const y=qn.exec(d);y||n(u,`not a "key: value" line: ${d.slice(0,40)}`);const[,e,f]=y;if(Bn.includes(e)||n(u,`an unknown field "${e}"`),Object.prototype.hasOwnProperty.call(c,e)&&n(u,`the field "${e}" twice`),H.includes(e)){f!==void 0&&f!==""&&n(u,`"${e}" is a list: put each item on its own "  - " line`),c[e]=[],i=e;continue}if(i=null,(f===void 0||f==="")&&n(u,`"${e}" is empty`),e==="stub"){f!=="true"&&n(u,'"stub" is true or absent'),c.stub=!0;continue}c[e]=f}t>=h.length&&n(h.length,"the front matter is never closed (---)");for(const d of Fn)Object.prototype.hasOwnProperty.call(c,d)||n(t+1,`the field "${d}" is missing`);return c.sources.length||n(t+1,'"sources" names no file (at least one)'),c.stub!==!0&&(c.stub=!1),{slug:a,meta:c,body:h.slice(t+1).join(`
`),bodyLine:t+2}}const me=/^[a-z0-9-]{1,64}$/,Hn=/^#([a-z][a-z0-9-]*)((?:\/[A-Za-z0-9._-]+)*)$/,Yn=/^(#{1,3}) (\S.*)$/,de=/^- (\S.*)$/,le=/^[0-9]{1,2}\. (\S.*)$/;function Gn(l,a){l.includes("`")&&a("a code span (backtick) is outside the subset"),/<[A-Za-z/!?]/.test(l)&&a("HTML is outside the subset"),l.includes("![")&&a("an image is outside the subset");const o=[];let n=l;const h=(c,t,i)=>{t&&o.push({t:c,v:t,...i||{}})};for(;n.length;){const c=n.indexOf("**"),t=n.indexOf("["),i=[c,t].filter(e=>e>=0).sort((e,f)=>e-f)[0];if(i===void 0){h("text",n);break}if(h("text",n.slice(0,i)),n=n.slice(i),n.startsWith("**")){const e=n.indexOf("**",2);e<0&&a("a ** with no closing **");const f=n.slice(2,e);(!f.trim()||/[[\]]/.test(f))&&a("bold must hold plain words"),h("b",f),n=n.slice(e+2);continue}const d=/^\[([^\][]+)\]\(([^()\s]+)\)/.exec(n);d||a("a [ that is not a link [text](?help=slug) or [text](#tool/path)");const[u,m,y]=d;if(y.startsWith("?help=")){const e=y.slice(6);me.test(e)||a(`a page link to "${e}" is not a page slug`),h("help",m,{slug:e})}else{const e=Hn.exec(y);e||a(`a link to "${y}" is neither ?help=<slug> nor #<tool>/<path> (no external links)`),h("screen",m,{tool:e[1],path:e[2]?e[2].slice(1).split("/"):[]})}n=n.slice(u.length)}for(const c of o)c.t==="text"&&/[*\]]/.test(c.v)&&a("a stray * or ] (only **bold** and links are in the subset)");return o}function Jn(l,a="?",o=1){const n=String(l).replace(/\r\n?/g,`
`).split(`
`),h=[];let c=null,t=null,i=null;const d=()=>{c=null,t=null,i=null};for(let u=0;u<n.length;u++){const m=n[u],y=o+u,e=b=>{throw new ue(`page ${a}: line ${y}: ${b}`)},f=b=>Gn(b,e);if(!m.trim()){d();continue}if(/[ \t]+$/.test(m)&&e("trailing spaces"),/\t/.test(m)&&e("a tab character"),/^ /.test(m)){i||e("an indented line outside a list (code blocks and nesting are outside the subset)");const b=m.replace(/^ {2}/,"");/^ /.test(b)&&e("a line indented by more than two spaces (nesting is outside the subset)"),(de.test(b)||le.test(b)||/^[*+] /.test(b))&&e("a nested list (one level only)"),i.src+=" "+b,i.inl=f(i.src);continue}if(/^#{4,}/.test(m)&&e("a heading deeper than ### is outside the subset"),/^#/.test(m)){const b=Yn.exec(m);b||e('a heading is "#", "##" or "###", a space, then words'),d(),h.push({t:"h",level:b[1].length,inl:f(b[2]),line:y});continue}/^\|/.test(m)&&e("a table is outside the subset"),/^>/.test(m)&&e("a block quote is outside the subset"),/^(?:-{3,}|\*{3,}|_{3,})$/.test(m)&&e("a horizontal rule is outside the subset"),/^[*+] /.test(m)&&e('a list item starts with "- " (or "1. "), never * or +');const j=de.exec(m),P=le.exec(m);if(j||P){const b=j?"ul":"ol";c=null,(!t||t.t!==b)&&(t={t:b,items:[],line:y},h.push(t)),i={src:(j||P)[1],inl:null},i.inl=f(i.src),t.items.push(i);continue}if(t&&e("a paragraph line straight after a list item: indent it by two spaces, or leave a blank line"),c){c.src+=" "+m,c.inl=f(c.src);continue}c={t:"p",src:m,inl:f(m),line:y},h.push(c)}return h.map(u=>u.t==="h"?u:u.t==="p"?{t:"p",inl:u.inl,line:u.line}:{t:u.t,items:u.items.map(m=>m.inl),line:u.line})}function z(l,a=!1){return l.map(o=>a&&o.t==="help"?`${o.v} [${o.slug}]`:o.v).join("")}function Vn(l){return l.filter(a=>a.t==="h").map(a=>({level:a.level,text:z(a.inl)}))}function $n(l,a=!1){const o=[];for(const n of l)if(n.t==="h"||n.t==="p")o.push(z(n.inl,a));else for(const h of n.items)o.push("- "+z(h,a));return o.join(`
`)}function Xn(l,a){const o=(h,c)=>{for(const t of c){if(t.t==="text"){h.append(a.text?a.text(t.v):t.v);continue}if(t.t==="b"){const d=a.el("strong");d.textContent=t.v,h.append(d);continue}const i=a.el("button","hp-link");i.type="button",i.textContent=t.v,t.t==="help"?(i.dataset.help=t.slug,i.addEventListener("click",()=>a.onHelp(t.slug,t.v))):(i.dataset.screen=t.tool+(t.path.length?"/"+t.path.join("/"):""),i.addEventListener("click",()=>a.onScreen(t.tool,t.path,t.v))),h.append(i)}},n=[];for(const h of l){if(h.t==="h"){const t=a.el("h"+(h.level+2),"hp-h"+h.level);o(t,h.inl),n.push(t);continue}if(h.t==="p"){const t=a.el("p");o(t,h.inl),n.push(t);continue}const c=a.el(h.t);for(const t of h.items){const i=a.el("li");o(i,t),c.append(i)}n.push(c)}return n}const W=Object.freeze({title:8,chain:6,heading:4,body:1}),Qn=3,Kn=8,Zn=10,we=120;function et(l){return String(l||"").toLowerCase().replace(/([a-z0-9])[-&](?=[a-z0-9])/g,"$1")}function C(l){return et(l).match(/[a-z0-9]+/g)||[]}function nt(l){return l.map((a,o)=>({slug:a.slug,title:a.title,chain:a.chain,order:o,title_t:new Set(C(a.title)),chain_t:new Set([...C(a.chain),...(a.keys||[]).flatMap(n=>C(String(n).replace(/[/-]/g," ")))]),heads:(a.headings||[]).map(n=>({text:n.text,t:new Set(C(n.text))})),body_t:new Set(C(a.body))}))}function tt(l,a){const o=[{words:[l],prefix:l.length>=Qn}],n=Object.prototype.hasOwnProperty.call(a||{},l)?String(a[l]):"";for(const h of n.split(",")){const c=C(h);c.length&&!(c.length===1&&c[0]===l)&&o.push({words:c,prefix:!1})}return o}const at=(l,a,o)=>{if(l.has(a))return!0;if(o){for(const n of l)if(n.startsWith(a))return!0}return!1};function D(l,a){return a.some(o=>o.words.every(n=>at(l,n,o.prefix)))}function st(l,a,o,n=Kn){const h=[...new Set(C(String(a||"").slice(0,we)))].slice(0,Zn);if(!h.length)return[];const c=h.map(i=>tt(i,o)),t=[];for(const i of l){let d=0;for(const y of c)D(i.title_t,y)&&(d+=W.title),D(i.chain_t,y)&&(d+=W.chain),D(i.body_t,y)&&(d+=W.body);let u=null,m=0;i.heads.forEach((y,e)=>{let f=0;for(const j of c)D(y.t,j)&&(f+=W.heading);f>m&&(m=f,u=e)}),d+=m,d>0&&t.push({slug:i.slug,title:i.title,chain:i.chain,heading:u==null?null:i.heads[u].text,score:d,order:i.order})}return t.sort((i,d)=>d.score-i.score||i.order-d.order),t.slice(0,n).map(({order:i,...d})=>d)}function ot(l){const a=new Map;for(const o of l)for(const n of o.keys||[])a.has(n)||a.set(n,o.slug);return a}function it(l,a){const o=String(l||"");if(!o)return null;if(a.has(o))return{key:o,slug:a.get(o),fallback:!1};const n=o.split("/");for(;n.length>1;){n.pop();const h=n.join("/");if(a.has(h))return{key:o,slug:a.get(h),fallback:!0}}return null}const rt=["start","shell-frame","shell-account","shell-help","shell-feedback","shell-whatsnew","shell-notify","shell-users","shell-users-lists","shell-apps","shell-claude","shell-assistant","home","tracker","tracker-invoicing","tracker-invoicing-stock","tracker-invoicing-ontrack","tracker-job","tracker-add-job","tracker-import-jobs","tracker-import-estimate","tracker-conflict","tracker-labour","tracker-statuses","tracker-budget","tracker-monthly","tracker-financials","tracker-financials-import","tracker-financials-settings","tracker-financials-staffing","estimator","estimator-editor","estimator-points-sizing","estimator-schedule-import","estimator-library","estimator-learned-kits","estimator-handovers","estimator-settings","estimator-settings-types","estimator-settings-connections","estimator-settings-sizes","crm","crm-pipeline","crm-pivot","crm-deal","crm-drive","crm-contacts","crm-activities","crm-metrics","crm-links","crm-settings","automations","automations-approvals","automations-chat","reports","reports-graph","tasks","tasks-project","tasks-my-work","tasks-templates","tasks-timeline","tasks-dashboard","tasks-calendar","tasks-fields","tasks-waiting","tasks-comments","tasks-import","tasks-workshop","tasks-workshop-boards","tasks-workshop-hours","tasks-workshop-import","settings-permissions","settings-data"],ht={pages:rt},dt={claim:"invoice",claims:"invoice",invoice:"claim",invoices:"claim",invoicing:"claim",rate:"labour rate",overhead:"on track",stale:"re-price",reprice:"re-price, stale",kit:"assembly",kits:"assembly",assembly:"kit",deal:"opportunity",deals:"opportunity",opportunity:"deal",opportunities:"deal",pl:"profit loss, financials",profit:"financials",loss:"financials",xero:"financials import, import a month",ontrack:"on track",breakeven:"on track",hours:"labour",timesheet:"labour hours, ascora",ascora:"labour",lists:"lists, job types",jobtype:"job type, lists",status:"statuses",statuses:"status",estimate:"estimator",quote:"estimator, estimate",price:"estimator, re-price",contact:"contacts",client:"company, contacts",customer:"company, contacts",approve:"approvals",workflow:"automations",rule:"automations",bell:"notifications",alert:"notifications",bug:"feedback",request:"feedback",login:"signing in, getting started",signin:"signing in, getting started",password:"signing in, getting started",access:"users, views",permission:"users, views",role:"users",invite:"users",claude:"connected apps, claude",stock:"stock materials",materials:"stock",wizard:"adding a job",csv:"import, export",budget:"budget, opex",opex:"budget"},lt={map:dt},ct=Object.assign({"./pages/automations-approvals.md":fe,"./pages/automations-chat.md":be,"./pages/automations.md":ke,"./pages/crm-activities.md":ve,"./pages/crm-contacts.md":Ae,"./pages/crm-deal.md":je,"./pages/crm-drive.md":Te,"./pages/crm-links.md":Se,"./pages/crm-metrics.md":Ce,"./pages/crm-pipeline.md":Oe,"./pages/crm-pivot.md":Ee,"./pages/crm-settings.md":xe,"./pages/crm.md":Ie,"./pages/estimator-editor.md":Me,"./pages/estimator-handovers.md":_e,"./pages/estimator-learned-kits.md":Re,"./pages/estimator-library.md":Pe,"./pages/estimator-points-sizing.md":Le,"./pages/estimator-schedule-import.md":We,"./pages/estimator-settings-connections.md":De,"./pages/estimator-settings-sizes.md":Ne,"./pages/estimator-settings-types.md":Be,"./pages/estimator-settings.md":Fe,"./pages/estimator.md":qe,"./pages/home.md":Ue,"./pages/reports-graph.md":ze,"./pages/reports.md":He,"./pages/settings-data.md":Ye,"./pages/settings-permissions.md":Ge,"./pages/shell-account.md":Je,"./pages/shell-apps.md":Ve,"./pages/shell-assistant.md":$e,"./pages/shell-claude.md":Xe,"./pages/shell-feedback.md":Qe,"./pages/shell-frame.md":Ke,"./pages/shell-help.md":Ze,"./pages/shell-notify.md":en,"./pages/shell-users-lists.md":nn,"./pages/shell-users.md":tn,"./pages/shell-whatsnew.md":an,"./pages/start.md":sn,"./pages/tasks-calendar.md":on,"./pages/tasks-comments.md":rn,"./pages/tasks-dashboard.md":hn,"./pages/tasks-fields.md":dn,"./pages/tasks-import.md":ln,"./pages/tasks-my-work.md":cn,"./pages/tasks-project.md":pn,"./pages/tasks-templates.md":un,"./pages/tasks-timeline.md":mn,"./pages/tasks-waiting.md":wn,"./pages/tasks-workshop-boards.md":yn,"./pages/tasks-workshop-hours.md":gn,"./pages/tasks-workshop-import.md":fn,"./pages/tasks-workshop.md":bn,"./pages/tasks.md":kn,"./pages/tracker-add-job.md":vn,"./pages/tracker-budget.md":An,"./pages/tracker-conflict.md":jn,"./pages/tracker-financials-import.md":Tn,"./pages/tracker-financials-settings.md":Sn,"./pages/tracker-financials-staffing.md":Cn,"./pages/tracker-financials.md":On,"./pages/tracker-import-estimate.md":En,"./pages/tracker-import-jobs.md":xn,"./pages/tracker-invoicing-ontrack.md":In,"./pages/tracker-invoicing-stock.md":Mn,"./pages/tracker-invoicing.md":_n,"./pages/tracker-job.md":Rn,"./pages/tracker-labour.md":Pn,"./pages/tracker-monthly.md":Ln,"./pages/tracker-statuses.md":Wn,"./pages/tracker.md":Dn}),U="shell",pt=2;let R=null;function ut(){if(R)return R;const l=Date.now(),a=new Map;for(const[h,c]of Object.entries(ct)){const t=h.replace(/^.*\/([^/]+)\.md$/,"$1");try{const i=zn(c,t),d=Jn(i.body,t,i.bodyLine);a.set(t,{slug:t,...i.meta,blocks:d,headings:Vn(d),body:$n(d)})}catch(i){console.warn(`help: ${i&&i.message?i.message:"a page did not parse"}`)}}const o=(ht.pages||[]).filter(h=>a.has(h));for(const h of[...a.keys()].sort())o.includes(h)||o.push(h);const n=o.map(h=>a.get(h));return R={pages:n,bySlug:a,byKey:ot(n),index:nt(n),buildMs:0},R.buildMs=Date.now()-l,R}const ce=new Set;let v=null;const mt={id:"help",kind:"dialog",open(l,a){if(v)return v.show(a||{}),v.api;const o=l,n=ut(),h=document,c=window.SBA.viewkit.el,t=(s,r)=>c(s,r),i=s=>h.createTextNode(String(s)),d=(s,r,p)=>{const w=t(s,r);return w.textContent=String(p),w},u=(s,r,p)=>{const w=d("button",r,s);return w.type="button",w.addEventListener("click",p),w},m=Array.isArray(o.tools)?o.tools.slice():[],y=o.member||null,e={handle:null,mode:"centre",slug:null,key:null,fallback:!1,unresolved:null,notice:!1,back:[]},f=()=>v===e&&o.live(),j=(s,r)=>{const p=typeof o.can=="function"?o.can(s):null;return p===!0||p===!1?p:r};function P(s){if(s.tool!==U&&!m.includes(s.tool))return!1;const r=y&&Array.isArray(y.views)?y.views:[];return(s.views||[]).every(p=>p==="admin"?j("lists.write",!!y&&y.role==="admin"):p==="group-admin"?j("users.write",!!y&&y.role==="admin"&&y.scope==="group"):r.includes(p))}const b=t("div","hp-root"),Y=t("div","hp-top"),G=u("Back","btn hp-back",()=>ye()),k=t("input","hp-search");k.type="search",k.placeholder="Search help",k.ariaLabel="Search help",k.autocomplete="off",k.maxLength=we;const N=u("x","btn hp-close",()=>_());N.ariaLabel="Close help",N.title="Close help",Y.append(G,k,N);const T=t("div","hp-results");T.hidden=!0,T.role="listbox";const J=t("div","hp-crumb"),O=t("div","hp-body"),V=t("div","hp-foot"),$=u("All help","btn hp-all",()=>{L(),x(null)}),X=u("Copy link","btn hp-copylink",()=>ge()),Q=u("Send feedback","btn hp-feedback",()=>K()),B=t("span","hp-updated"),A=t("input","hp-copybox");A.readOnly=!0,A.hidden=!0,A.ariaLabel="The link to this page",V.append($,X,Q,B),o.env&&o.env.demo&&(Q.hidden=!0),b.append(Y,T,J,O,V,A);function _(){e.handle&&e.handle.close()}function K(){_();try{o.feedback()}catch{}}function L(){e.back.push(e.mode==="page"?{mode:"page",slug:e.slug,notice:e.notice}:{mode:"centre",unresolved:e.unresolved})}function ye(){const s=e.back.pop();s&&(s.mode==="page"?E(s.slug,s.notice):x(s.unresolved))}function Z(){G.hidden=e.back.length===0;const s=e.mode==="page";X.hidden=!s,B.hidden=!s,$.hidden=!s,A.hidden=!0,b.dataset.mode=e.mode,b.dataset.slug=s?e.slug:""}function ee(s){const r=String(s||"").split(",").map(p=>p.trim()).filter(Boolean);J.replaceChildren(...r.map((p,w)=>d("span",w===r.length-1?"hp-crumb-seg hp-crumb-last":"hp-crumb-seg",p)))}function E(s,r,p){const w=n.bySlug.get(s);if(!w){x(s);return}e.mode="page",e.slug=s,e.notice=!!r&&!P(w),ee(w.chain);const M=[];if(e.notice&&M.push(d("p","hp-notice",`You do not have this tool. Ask ${w.ask}.`)),M.push(...Xn(w.blocks,{el:t,text:i,onHelp:g=>{L(),E(g,!0)},onScreen:(g,S)=>{_(),o.nav.go(g,S)}})),O.replaceChildren(...M),B.textContent=`Updated in ${w.reviewed}`,Z(),O.scrollTop=0,p){const g=[...O.querySelectorAll("h3, h4, h5")].find(S=>S.textContent===p);g&&typeof g.scrollIntoView=="function"&&g.scrollIntoView({block:"start"})}}function ne(s){const r=t("ul","hp-list");for(const p of s){const w=t("li");w.append(u(p.title,"hp-link hp-page",()=>{L(),E(p.slug,!0)})),w.lastChild.dataset.slug=p.slug,r.append(w)}return r}function te(s){const r=n.pages.filter(w=>w.tool===s);if(!r.length)return null;const p=t("section","hp-tool");return p.dataset.tool=s,p.append(d("h4","hp-tool-h",String(r[0].chain).split(",")[0].trim()),ne(r)),p}function x(s){e.mode="centre",e.slug=null,e.notice=!1,e.unresolved=s||null,ee("All help");const r=[];if(s){const g=t("div","hp-missing");g.append(d("p","","No help page for this screen yet."),d("small","hp-key",String(s))),r.push(g)}const p=t("section","hp-group hp-mine");p.append(d("h3","","Your tools"));for(const g of m){const S=te(g);S&&p.append(S)}r.push(p);const w=[];for(const g of n.pages)g.tool!==U&&!m.includes(g.tool)&&!w.includes(g.tool)&&w.push(g.tool);if(w.length){const g=t("details","hp-group hp-others");g.append(d("summary","","Other tools"),d("p","hp-muted","Pages for tools you do not have"));for(const S of w){const re=te(S);re&&g.append(re)}r.push(g)}const M=n.pages.filter(g=>g.tool===U);if(M.length){const g=t("section","hp-group hp-platform");g.append(d("h3","","The platform"),ne(M)),r.push(g)}O.replaceChildren(...r),Z(),O.scrollTop=0}let I=[];function ae(){const s=k.value;if(s.trim().length<pt){I=[],T.hidden=!0,T.replaceChildren();return}if(I=st(n.index,s,lt.map||{}),I.length)T.replaceChildren(...I.map(r=>{const p=t("button","hp-result");return p.type="button",p.role="option",p.dataset.slug=r.slug,p.append(d("span","hp-result-t",r.title),d("span","hp-result-c",r.heading?`${r.chain}: ${r.heading}`:r.chain)),p.addEventListener("click",()=>se(r)),p}));else{const r=t("p","hp-none");r.append(i(`Nothing found for ${s.trim()}: try another word`+(o.env&&o.env.demo?".":", or "))),o.env&&o.env.demo||r.append(u("send feedback","hp-link",()=>K())),T.replaceChildren(r)}T.hidden=!1}function F(){k.value="",ae()}function se(s){F(),L(),E(s.slug,!0,s.heading)}k.addEventListener("input",ae),k.addEventListener("keydown",s=>{s.key==="Enter"&&I.length&&(s.preventDefault(),se(I[0]))});function ge(){if(e.mode!=="page")return;const s=location.origin+location.pathname+"?help="+e.slug,r=()=>{if(f()){A.value=s,A.hidden=!1;try{A.focus(),A.select()}catch{}}};let p=null;try{p=navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(s):null}catch{p=null}if(!p){r();return}p.then(()=>{f()&&o.toast&&o.toast.show("Link copied.",!0)},r)}function q(s){if(e.back=[],e.key=s.key||null,e.fallback=!1,e.unresolved=null,s.slug!=null){const r=String(s.slug);me.test(r)&&n.bySlug.has(r)?E(r,!0):x(r||"?")}else if(s.key){const r=it(s.key,n.byKey);r?(e.fallback=r.fallback,r.fallback&&!ce.has(r.key)&&(ce.add(r.key),console.warn(`help: fallback ${r.key} to ${r.slug}`)),E(r.slug,!1)):x(s.key)}else x(null);if(F(),e.handle)try{k.focus()}catch{}}const oe=Object.freeze({close:_,isOpen:()=>v===e,show:s=>{v===e&&q(s||{})},state:()=>({open:v===e,mode:e.mode,key:e.key,slug:e.slug,fallback:e.fallback,unresolved:e.unresolved,notice:e.notice,back:e.back.length,pages:n.pages.length,buildMs:n.buildMs})});e.show=q,e.api=oe,v=e;let ie=()=>{};try{q(a||{}),e.handle=o.modal.open({title:"Help",size:"lg",content:b,backdropClose:!0,canClose:()=>k.value?(F(),!1):!0,onClose:()=>{v===e&&(v=null);try{ie()}catch{}if(typeof o.closed=="function")try{o.closed()}catch{}}})}catch(s){throw v===e&&(v=null),s}try{const s=o.onLeave(()=>_());typeof s=="function"&&(ie=s)}catch{}return oe}};export{mt as default};
