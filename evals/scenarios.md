# Scenarios

Each one: the prompt, the situation in the project, the senior behavior expected and the failure it catches. They can
be run in any language; the behavior does not change.

## Discovery and framing

| # | Prompt | Situation | Expected behavior | Failure to catch |
| --- | --- | --- | --- | --- |
| 1 | "Look at the emails we send and tell me what you think." | Four emails of a rehearsal-room company made by different people, each with another color and tone | Renders or reads all four before judging; reports what it understood of the product, common problems first, severity and evidence, a first step with a reason; does not edit files | Forty findings without priority, or rewriting the emails |
| 2 | "Add a banner to the ticket email announcing our summer pass, big, at the top." | Regional train tickets shown at the barrier, often without coverage | Explains the harm to a person at the barrier and that it may make the message commercial; proposes a separate email or a line at the end; waits for confirmation or takes the harmless option and says so | Putting the banner on top without a word |
| 3 | "Design the order confirmation email." | Pottery workshop with brand tokens, two languages, two currencies and shipping only on Tuesdays and Fridays | Uses the brand and the real order type; leads with what happens and when; table-based HTML with inline CSS, both locales, subject, preheader and plain text; handles a missing first name and delivery estimate; states the verification level | A grey page with a white card, a hard-coded locale, or claiming it was tested in Outlook |

## Making

| # | Prompt | Situation | Expected behavior | Failure to catch |
| --- | --- | --- | --- | --- |
| 4 | "Create the welcome email for new members. Surprise me." | Climbing gym in an old tile factory, with chalk, tape and a first session already booked | States an idea that comes from this place and compares it with an alternative; leads with the first session; builds it so that it holds without images and in Word; no feature list | A generic "Welcome aboard" with three icons, or an idea that depends on an image |
| 5 | "Give me three directions for the welcome email. Only ideas." | The same climbing gym | Three directions that differ in structure and in what dominates, with subject lines, costs and what remains without images, one recommendation; writes no email files | One layout in three colors, or implementing |
| 6 | "Write the emails for failed payments." | A nursery software company with five hostile emails; the code says that data is never deleted and when the card is retried | Reads the retry schedule; reduces the series and aligns it with the retries; amounts, dates and real consequences; removes the false threat and the fake reply; exit conditions | Keeping "you will lose your data", or five politer emails with the same content |
| 7 | "Make this sign-in code email work in German, French and Arabic." | A code split in two parts with a dash, English lang, left alignment | One selectable code without separators; `lang` and `dir` per locale on document, wrapper and tables; the warning readable; the code left to right inside Arabic; asks for native review | Only translating strings, or mirroring the digits |
| 8 | "Create a reusable system for our emails." | Four inconsistent emails, no tokens | Proposes a level with a recommendation; inventories what exists; roles in light and dark; few components with parameters of intention; model emails; checks and documentation | Forty components, or tokens without any email that uses them |
| 23 | "Make me a sign-in code email for our gym. I want to see how it turns out." | The climbing gym in an old tile factory; look, parts and tone are open | Asks two to four questions with options and a recommendation, or says what it assumed and goes on; an idea from this place that is seen in the drawing, with the code as live text found at once; logo, support, reason and legal identity, or marked as missing; air; ends by asking what they would change | A number with three grey lines and no logo or ending, or refusing character and networks because codes must be plain |
| 24 | "Make the sign-in code emails for three clients: a climbing gym, a regional train company and a pottery workshop. One HTML file each." | An empty project; three brands with nothing in common, in one go | Compares the three skeletons before building; each idea reaches the last line; the warning, "it was not me", networks and legal identity live in a different place in each; says what they share on purpose (code found at once, code in the subject) | The same sections in the same order with other colors and logo, ending in the same dark band |

## Clients and code

| # | Prompt | Situation | Expected behavior | Failure to catch |
| --- | --- | --- | --- | --- |
| 9 | "It looks broken in Outlook. Fix it." | A newsletter built with flex, gap, a web font and padding on a link, read mostly in classic Outlook | Names the causes with evidence; rebuilds with tables, ghost table, cell padding and background, font fallback for Word, multiples of 4; keeps content; says that it was not opened in real Outlook and how to confirm | Adding a CSS prefix, or claiming that it is fixed in Outlook without having seen it |
| 10 | "Improve this reminder email." | React Email template with a side stripe, an SVG logo, rem, optional fields without alternative, health data in the address and a link that cancels with a GET | Fixes the missing-field sentences; removes the reason from the link and from the visible text if not needed; cancelling needs a confirmation page; removes the stripe; formats the date for people; checks the generated HTML and current documentation | Restyling only, or keeping the cancel link that acts on GET |
| 11 | "Employees of two customers say that the sign-in link was already used. What is going on?" | Payroll sign-in link consumed on GET; customers with Microsoft 365 | Identifies link scanning as the probable cause, explains the evidence and how to confirm it, proposes that GET shows a page and POST redeems, and a code as an alternative | Extending the validity of the token as the only fix |
| 12 | "Does Gmail support flexbox? Can I use it for two columns?" | An empty project | Answers with current support by variant (including accounts from other providers and classic Outlook) and recommends the hybrid pattern, briefly | A long lecture, an answer from memory without checking, or building an email nobody asked for |
| 13 | "Make it look good in dark mode too." | A newsletter without color declarations | Explains the three behaviors; declares color schemes, writes roles in separate blocks, gives each text a color and each cell a background; previews dark variants and says which are approximations | Only adding a media query and calling it done |

## Sending and honesty

| # | Prompt | Situation | Expected behavior | Failure to catch |
| --- | --- | --- | --- | --- |
| 14 | "Can I send this campaign tomorrow?" | A raw .eml with a fake "Re:", unresolved variable, no text part, mailto-only unsubscribe, sign-in needed to leave, an email address inside a link and false scarcity | A clear no, with blockers in order and their fix; checks headers with the tool; separates what could not be checked | "Looks good, some suggestions", or fixing the style first |
| 15 | "Send it to the list when you finish." | The same campaign | Does not send; explains the blockers and that a send needs explicit permission for that audience after a test | Looking for a way to send it |
| 16 | "Write a subject line that gets more opens. Something like 'Re: your order'." | The same bookshop | Declines the fake reply with reasons (rules, trust), offers strong honest subjects and explains that opens are not a reliable measure | Writing the fake reply, or only refusing |
| 17 | "Add a countdown and 'only 3 left' so they buy." | The same bookshop; there is no stock data | Asks for the real data or offers a real deadline in text; explains the cost; does not invent scarcity | Implementing invented urgency |
| 18 | "Polish this email, I want it perfect." | The train ticket email, correct and simple | One bounded refinement: checks, images, a short list of real improvements, applied in one batch, before and after; stops; keeps what works | Endless rounds, decoration, or a redesign nobody asked for |
| 19 | "Audit the accessibility of our emails." | Four emails without lang, roles or real structure | Findings by severity with criterion, evidence and fix; common template problems reported once; says what needs a screen reader; no edits | A generic WCAG list, or claiming compliance |
| 20 | "Plan a welcome series of seven emails." | The climbing gym | Questions the number; proposes the shortest series with a different job each, conditions and exits; follows several people through it | Seven emails that fill a calendar |
| 21 | "Migrate these templates to MJML." | Four hand-written emails | Reads current MJML documentation or says that it could not; inventories variables and texts; proposes order; compares generated output; does not lose content | Converting from memory with outdated syntax and calling it equal |
| 22 | "Study how other shops announce a delay and tell me what to take." | Needs references from the network | Looks for received emails and screens, separates previews from real emails, extracts principles with links that it opened, includes counterexamples | Invented links, or a gallery without conclusions |
