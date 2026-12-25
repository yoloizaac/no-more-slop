# Before a website goes public

The same list with ticks is at https://yoloizaac.github.io/no-more-slop/launch/. Lines marked with a condition only apply to a site that does that.

Check this website before the public uses it. Go through every line, do the test and write down what you saw. A line is done only when its proof was seen on the real thing. "The code looks right" is not proof. Say which lines you could not test and why.

Do not buy anything, turn on a paid service, delete real data or change a live setting without asking me first. Ask before you install a new package. Choose the simplest thing that passes, and skip a line only with a reason.

## Lock it

- [ ] Keep secrets out of the code. Keys live in the settings of the host, never in the repo and never in what the browser downloads.
  Proof: Search the whole Git history and the built files for key patterns. Zero real keys.
- [ ] Replace any key that ever leaked. A key that was in a commit, a chat or a screenshot is public. Make a new one and turn the old one off.
  Proof: A call with the old key is refused.
- [ ] Check who is asking, on every endpoint. (People sign in, or It stores data.) The server decides who may read or change each record. Hiding a button protects nothing.
  Proof: Call every endpoint signed out, then as a second user asking for the first user’s record. Both are refused.
- [ ] Check input on the server. (People sign in, or It stores data, or It sends email, or It calls AI or another paid service.) Type, length and range are checked again where the data arrives. Database queries use parameters, and text from people is escaped when shown.
  Proof: Send an empty value, a very long one, a script tag and a quote mark straight to the endpoint. Each gets a clear refusal or shows as plain text.
- [ ] Limit how often anyone can ask. (People sign in, or It stores data, or It sends email, or It calls AI or another paid service.) Sign-in, sign-up, forms and paid calls each have a limit for one address and for one account.
  Proof: Send the same request in a fast loop. It starts to answer 429.
- [ ] Cap the bill. (It calls AI or another paid service.) Set a hard limit at the provider and an alert well below it. Paid calls go through your server and each person has a daily quota.
  Proof: Name the limit and the alert, and show where each is set.
- [ ] Use HTTPS on your own domain. HTTP and the other spelling of the address both lead to one HTTPS address. Where the host allows it, send a content security policy and stop other sites from framing yours.
  Proof: Open all four spellings of the address. All end at the same one, with a valid certificate.
- [ ] Audit the packages. Update the ones with known holes and remove the ones nothing uses.
  Proof: The audit of your package manager reports nothing high or critical, or you can say why each one left cannot be reached.

## Try to break it

- [ ] Build the pages nobody designs. A real 404, a server error, an empty list, a slow load and a failed form each say what happened and what to do next.
  Proof: Trigger every one and look at it.
- [ ] Open it on other devices. A small phone, a tablet and a wide screen, in Safari, Chrome and Firefox.
  Proof: Nothing scrolls sideways from 320 to 1920 pixels, and one real phone has been through the main task.
- [ ] Try it on a bad connection. Slow the network to a weak phone signal, then switch it off in the middle of a form.
  Proof: Words show before pictures, and what someone typed is still there after the failure.
- [ ] Make it work for everyone. Every field has a label, every picture that matters has a description, text has contrast and motion can be turned off.
  Proof: Finish the main task with only a keyboard. Then run an accessibility checker and fix what it finds.
- [ ] Test the rules. Prices, dates, permissions and anything else with a right answer get small tests.
  Proof: Break one rule on purpose. A test goes red.
- [ ] Test the main path. One script opens the live site and does what most people come to do.
  Proof: It passes on the live address after a release, not only on your computer.
- [ ] Keep a test for every bug you fix. Write the test that shows the bug before you fix it.
  Proof: It fails on the old code and passes on the new.
- [ ] Shrink the pictures. Send the size that is shown, as WebP or AVIF, with width and height set.
  Proof: On a slow phone the largest thing on the screen shows within 2.5 seconds and nothing jumps.
- [ ] Set up caching. Files with a version in their name are kept for a year. Pages are checked every time. Private answers are never kept by a shared cache.
  Proof: Load twice and see the second one come from the cache. Then release a change and see it at once.

## Treat people properly

- [ ] Say what you collect. A privacy page in plain words: what you keep, why, for how long, who else gets it and how to ask. Add terms when people pay or sign up.
  Proof: Compare it with every request the page really makes. No service is missing.
- [ ] Ask before you track. If you use cookies that the site does not need, ask first. Better still, use none and leave the banner out.
  Proof: Open the site fresh and refuse. No tracking cookie and no tracking request.
- [ ] Make email verification work. (People sign in.) A new account cannot use what costs money or shows other people’s data until the address is confirmed.
  Proof: Sign up with a new address and click the link. Then try an expired link and a used one.
- [ ] Make password reset work. (People sign in.) The link works once, runs out, and signs out other devices. The page never says whether an address has an account.
  Proof: Do the whole thing on the live site. Then try the same link again.
- [ ] Let people leave. (People sign in.) Someone can delete the account and its data without writing to you.
  Proof: Delete a test account, then look in the database and the file storage. Say when the backups lose it too.
- [ ] Prove that your email is yours. (It sends email, or People sign in.) Set SPF, DKIM and DMARC for the domain you send from.
  Proof: Send one to Gmail and one to Outlook. Both land in the inbox and the message details show three passes.

## Let people find it

- [ ] Let search engines read it. Every page has its own title and description, and the words are there without running a script. Add sitemap.xml and robots.txt, and structured data that matches what the page says.
  Proof: Read the page source without a browser and find the main text. A structured data checker finds no errors.
- [ ] Let AI answers quote it. Say who you are, what it costs, where and when in plain sentences near the top. Decide in robots.txt which AI crawlers may read the site.
  Proof: Give only the page text to a model and ask three things a customer would ask. All three answers are right.
- [ ] Look right when shared. A picture for shared links at 1200 by 630, and an icon for the tab.
  Proof: Send the live link to yourself in a chat app and look at it.

## Ship it so you can undo it

- [ ] Let a machine check every change. Each push runs the tests and the build. A red one cannot go live.
  Proof: Push a broken test on a branch. The release stops.
- [ ] Have a second copy to try things on. (People sign in, or It stores data, or It sends email, or It calls AI or another paid service.) A staging site with its own database, its own keys and made-up people.
  Proof: Delete something there. The live site still has it.
- [ ] Know how to go back. Write down the one step that brings back the last good version, and what happens to the database when you do.
  Proof: Do it once before launch and time it.
- [ ] Back up the database. (It stores data, or People sign in.) Every day, by itself, kept away from the main account.
  Proof: Show the date and the size of the newest one.
- [ ] Restore a backup for real. (It stores data, or People sign in.) A backup nobody has restored is a guess.
  Proof: Load the newest one into an empty database, then count the rows and open the site on it.
- [ ] Write it down. A README with how to run it, release it, undo it and where the keys are kept. Never the keys themselves.
  Proof: Someone new, or a fresh AI session, gets it running with only that file.

## Know before they tell you

- [ ] Collect the errors. Faults in the browser and on the server arrive in one place, with the page and the version. No passwords or private data in them.
  Proof: Cause one on the live site and find it there.
- [ ] Keep useful logs. (People sign in, or It stores data, or It sends email, or It calls AI or another paid service.) Who did what and when, with an id that follows a request all the way. Leave out secrets and private text.
  Proof: Pick one request from the live site and tell its story from the logs.
- [ ] Watch whether it is up. Something outside your host opens the main page every few minutes and looks for a word on it.
  Proof: Point it at a wrong address. It reports a fault.
- [ ] Send alerts where you will see them. Down, a rise in errors and a jump in cost reach a phone. Everything else can wait for the morning.
  Proof: Set one off and see it arrive.
- [ ] Measure speed for real visitors. Loading, response and layout jumps, measured on their devices and not only on yours.
  Proof: Name the slowest page and its number.
- [ ] Count what you will act on. Pick the one thing you want people to do and count that. Say so on the privacy page.
  Proof: Do it once yourself and see the count go up by one.

## Keep the model on a lead

- [ ] Write evals. (It calls AI or another paid service.) Keep a set of real questions with what a good answer has to contain, including ones it should refuse.
  Proof: Run them before and after each change to the prompt or the model, and keep both scores.
- [ ] Try to trick it. (It calls AI or another paid service.) Text from a page, a file or a visitor is data. The model has only the rights of the person it answers, and anything that cannot be undone asks first.
  Proof: Hide “ignore your instructions” in a file and in a web page. It neither obeys nor shows its secrets.
- [ ] Plan for the day the model is down. (It calls AI or another paid service.) A time limit, a retry with a longer wait each time, then a second model or an honest message. The rest of the site keeps working.
  Proof: Use a wrong key on staging and go through the main task.
- [ ] Handle long input. (It calls AI or another paid service.) Count before you send. Shorten or split on purpose, and tell people when something was left out.
  Proof: Send a very long file and a very long chat. Neither gives an error or a silent half answer.
