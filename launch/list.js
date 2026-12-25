// What a public website needs before strangers use it. needs: which kind of site a check is for, empty means every site.
const launchNeeds=[['accounts','People sign in'],['data','It stores data'],['email','It sends email'],['paid','It calls AI or another paid service']]
const launchGroups=[
['safe','Lock it','What a stranger with bad plans tries first.'],
['works','Try to break it','On devices and connections that are not yours.'],
['people','Treat people properly','What visitors are owed once you ask them for something.'],
['found','Let people find it','Search engines, AI answers and shared links read the page too.'],
['ship','Ship it so you can undo it','A bad release should cost minutes.'],
['watch','Know before they tell you','You should hear about a fault before a visitor writes to you.'],
['ai','Keep the model on a lead','Only when a model answers people.']
]
const launch=[
{id:'secrets',group:'safe',needs:[],name:'Keep secrets out of the code',do:'Keys live in the settings of the host, never in the repo and never in what the browser downloads.',prove:'Search the whole Git history and the built files for key patterns. Zero real keys.'},
{id:'rotate',group:'safe',needs:[],name:'Replace any key that ever leaked',do:'A key that was in a commit, a chat or a screenshot is public. Make a new one and turn the old one off.',prove:'A call with the old key is refused.'},
{id:'endpoints',group:'safe',needs:['accounts','data'],name:'Check who is asking, on every endpoint',do:'The server decides who may read or change each record. Hiding a button protects nothing.',prove:'Call every endpoint signed out, then as a second user asking for the first user’s record. Both are refused.'},
{id:'input',group:'safe',needs:['accounts','data','email','paid'],name:'Check input on the server',do:'Type, length and range are checked again where the data arrives. Database queries use parameters, and text from people is escaped when shown.',prove:'Send an empty value, a very long one, a script tag and a quote mark straight to the endpoint. Each gets a clear refusal or shows as plain text.'},
{id:'rate',group:'safe',needs:['accounts','data','email','paid'],name:'Limit how often anyone can ask',do:'Sign-in, sign-up, forms and paid calls each have a limit for one address and for one account.',prove:'Send the same request in a fast loop. It starts to answer 429.'},
{id:'spend',group:'safe',needs:['paid'],name:'Cap the bill',do:'Set a hard limit at the provider and an alert well below it. Paid calls go through your server and each person has a daily quota.',prove:'Name the limit and the alert, and show where each is set.'},
{id:'headers',group:'safe',needs:[],name:'Use HTTPS on your own domain',do:'HTTP and the other spelling of the address both lead to one HTTPS address. Where the host allows it, send a content security policy and stop other sites from framing yours.',prove:'Open all four spellings of the address. All end at the same one, with a valid certificate.'},
{id:'packages',group:'safe',needs:[],name:'Audit the packages',do:'Update the ones with known holes and remove the ones nothing uses.',prove:'The audit of your package manager reports nothing high or critical, or you can say why each one left cannot be reached.'},

{id:'states',group:'works',needs:[],name:'Build the pages nobody designs',do:'A real 404, a server error, an empty list, a slow load and a failed form each say what happened and what to do next.',prove:'Trigger every one and look at it.'},
{id:'devices',group:'works',needs:[],name:'Open it on other devices',do:'A small phone, a tablet and a wide screen, in Safari, Chrome and Firefox.',prove:'Nothing scrolls sideways from 320 to 1920 pixels, and one real phone has been through the main task.'},
{id:'slow',group:'works',needs:[],name:'Try it on a bad connection',do:'Slow the network to a weak phone signal, then switch it off in the middle of a form.',prove:'Words show before pictures, and what someone typed is still there after the failure.'},
{id:'access',group:'works',needs:[],name:'Make it work for everyone',do:'Every field has a label, every picture that matters has a description, text has contrast and motion can be turned off.',prove:'Finish the main task with only a keyboard. Then run an accessibility checker and fix what it finds.'},
{id:'unit',group:'works',needs:[],name:'Test the rules',do:'Prices, dates, permissions and anything else with a right answer get small tests.',prove:'Break one rule on purpose. A test goes red.'},
{id:'smoke',group:'works',needs:[],name:'Test the main path',do:'One script opens the live site and does what most people come to do.',prove:'It passes on the live address after a release, not only on your computer.'},
{id:'regress',group:'works',needs:[],name:'Keep a test for every bug you fix',do:'Write the test that shows the bug before you fix it.',prove:'It fails on the old code and passes on the new.'},
{id:'images',group:'works',needs:[],name:'Shrink the pictures',do:'Send the size that is shown, as WebP or AVIF, with width and height set.',prove:'On a slow phone the largest thing on the screen shows within 2.5 seconds and nothing jumps.'},
{id:'cache',group:'works',needs:[],name:'Set up caching',do:'Files with a version in their name are kept for a year. Pages are checked every time. Private answers are never kept by a shared cache.',prove:'Load twice and see the second one come from the cache. Then release a change and see it at once.'},

{id:'privacy',group:'people',needs:[],name:'Say what you collect',do:'A privacy page in plain words: what you keep, why, for how long, who else gets it and how to ask. Add terms when people pay or sign up.',prove:'Compare it with every request the page really makes. No service is missing.'},
{id:'cookies',group:'people',needs:[],name:'Ask before you track',do:'If you use cookies that the site does not need, ask first. Better still, use none and leave the banner out.',prove:'Open the site fresh and refuse. No tracking cookie and no tracking request.'},
{id:'verify',group:'people',needs:['accounts'],name:'Make email verification work',do:'A new account cannot use what costs money or shows other people’s data until the address is confirmed.',prove:'Sign up with a new address and click the link. Then try an expired link and a used one.'},
{id:'reset',group:'people',needs:['accounts'],name:'Make password reset work',do:'The link works once, runs out, and signs out other devices. The page never says whether an address has an account.',prove:'Do the whole thing on the live site. Then try the same link again.'},
{id:'delete',group:'people',needs:['accounts'],name:'Let people leave',do:'Someone can delete the account and its data without writing to you.',prove:'Delete a test account, then look in the database and the file storage. Say when the backups lose it too.'},
{id:'mail',group:'people',needs:['email','accounts'],name:'Prove that your email is yours',do:'Set SPF, DKIM and DMARC for the domain you send from.',prove:'Send one to Gmail and one to Outlook. Both land in the inbox and the message details show three passes.'},

{id:'search',group:'found',needs:[],name:'Let search engines read it',do:'Every page has its own title and description, and the words are there without running a script. Add sitemap.xml and robots.txt, and structured data that matches what the page says.',prove:'Read the page source without a browser and find the main text. A structured data checker finds no errors.'},
{id:'answers',group:'found',needs:[],name:'Let AI answers quote it',do:'Say who you are, what it costs, where and when in plain sentences near the top. Decide in robots.txt which AI crawlers may read the site.',prove:'Give only the page text to a model and ask three things a customer would ask. All three answers are right.'},
{id:'share',group:'found',needs:[],name:'Look right when shared',do:'A picture for shared links at 1200 by 630, and an icon for the tab.',prove:'Send the live link to yourself in a chat app and look at it.'},

{id:'pipeline',group:'ship',needs:[],name:'Let a machine check every change',do:'Each push runs the tests and the build. A red one cannot go live.',prove:'Push a broken test on a branch. The release stops.'},
{id:'staging',group:'ship',needs:['accounts','data','email','paid'],name:'Have a second copy to try things on',do:'A staging site with its own database, its own keys and made-up people.',prove:'Delete something there. The live site still has it.'},
{id:'rollback',group:'ship',needs:[],name:'Know how to go back',do:'Write down the one step that brings back the last good version, and what happens to the database when you do.',prove:'Do it once before launch and time it.'},
{id:'backup',group:'ship',needs:['data','accounts'],name:'Back up the database',do:'Every day, by itself, kept away from the main account.',prove:'Show the date and the size of the newest one.'},
{id:'restore',group:'ship',needs:['data','accounts'],name:'Restore a backup for real',do:'A backup nobody has restored is a guess.',prove:'Load the newest one into an empty database, then count the rows and open the site on it.'},
{id:'readme',group:'ship',needs:[],name:'Write it down',do:'A README with how to run it, release it, undo it and where the keys are kept. Never the keys themselves.',prove:'Someone new, or a fresh AI session, gets it running with only that file.'},

{id:'errors',group:'watch',needs:[],name:'Collect the errors',do:'Faults in the browser and on the server arrive in one place, with the page and the version. No passwords or private data in them.',prove:'Cause one on the live site and find it there.'},
{id:'logs',group:'watch',needs:['accounts','data','email','paid'],name:'Keep useful logs',do:'Who did what and when, with an id that follows a request all the way. Leave out secrets and private text.',prove:'Pick one request from the live site and tell its story from the logs.'},
{id:'uptime',group:'watch',needs:[],name:'Watch whether it is up',do:'Something outside your host opens the main page every few minutes and looks for a word on it.',prove:'Point it at a wrong address. It reports a fault.'},
{id:'alerts',group:'watch',needs:[],name:'Send alerts where you will see them',do:'Down, a rise in errors and a jump in cost reach a phone. Everything else can wait for the morning.',prove:'Set one off and see it arrive.'},
{id:'speed',group:'watch',needs:[],name:'Measure speed for real visitors',do:'Loading, response and layout jumps, measured on their devices and not only on yours.',prove:'Name the slowest page and its number.'},
{id:'analytics',group:'watch',needs:[],name:'Count what you will act on',do:'Pick the one thing you want people to do and count that. Say so on the privacy page.',prove:'Do it once yourself and see the count go up by one.'},

{id:'evals',group:'ai',needs:['paid'],name:'Write evals',do:'Keep a set of real questions with what a good answer has to contain, including ones it should refuse.',prove:'Run them before and after each change to the prompt or the model, and keep both scores.'},
{id:'injection',group:'ai',needs:['paid'],name:'Try to trick it',do:'Text from a page, a file or a visitor is data. The model has only the rights of the person it answers, and anything that cannot be undone asks first.',prove:'Hide “ignore your instructions” in a file and in a web page. It neither obeys nor shows its secrets.'},
{id:'fallback',group:'ai',needs:['paid'],name:'Plan for the day the model is down',do:'A time limit, a retry with a longer wait each time, then a second model or an honest message. The rest of the site keeps working.',prove:'Use a wrong key on staging and go through the main task.'},
{id:'tokens',group:'ai',needs:['paid'],name:'Handle long input',do:'Count before you send. Shorten or split on purpose, and tell people when something was left out.',prove:'Send a very long file and a very long chat. Neither gives an error or a silent half answer.'}
]
const launchText=needs=>{
  const mine=launch.filter(c=>!c.needs.length||c.needs.some(n=>needs.includes(n)))
  return 'Check this website before the public uses it. Go through every line, do the test and write down what you saw. A line is done only when its proof was seen on the real thing. "The code looks right" is not proof. Say which lines you could not test and why.\n\nDo not buy anything, turn on a paid service, delete real data or change a live setting without asking me first. Ask before you install a new package. Choose the simplest thing that passes, and skip a line only with a reason.\n\n'+
    launchGroups.map(([id,name])=>[name,mine.filter(c=>c.group===id)]).filter(g=>g[1].length).map(([name,list])=>'## '+name+'\n\n'+list.map(c=>'- [ ] '+c.name+'. '+c.do+'\n  Proof: '+c.prove).join('\n')).join('\n\n')+'\n'
}
