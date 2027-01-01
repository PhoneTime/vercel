import Link from "next/link"
import { allModels, prices, money, slug, SITE } from "@/lib/site"

/* Guides: short, practical articles. Prices are read from the live price list,
   so they update whenever new prices are exported from the app. */

const lowest = (m: string, f: string) => {
  const o = prices[m]?.[f]
  return o && o.length ? Math.min(...o.map((x) => +x.p)) : null
}
const iphones = () => allModels().map((x) => x.model).filter((m) => /^iPhone/.test(m))
const range = (f: string, ms = iphones()) => {
  const v = ms.map((m) => lowest(m, f)).filter((x): x is number => x != null)
  return v.length ? { min: Math.min(...v), max: Math.max(...v) } : null
}

/* "$149" or a link to ask, if a model has no price yet */
function Price({ m, f }: { m: string; f: string }) {
  const v = lowest(m, f)
  return v != null ? <b className="tnum">{money(v)}</b> : <Link href={`/book?model=${encodeURIComponent(m)}`}>ask for a quote</Link>
}

function PriceTable({ f, models, label }: { f: string; models: string[]; label: string }) {
  const rows = models.filter((m) => lowest(m, f) != null)
  if (!rows.length) return null
  return (
    <div className="not-prose my-6 overflow-hidden rounded-2xl border border-line bg-white">
      <table className="w-full text-left tnum">
        <caption className="sr-only">{label}</caption>
        <thead><tr className="border-b border-line text-sm text-muted2"><th className="px-4 py-2.5 font-medium">Model</th><th className="px-4 py-2.5 text-right font-medium">{label}</th></tr></thead>
        <tbody>
          {rows.map((m) => (
            <tr key={m} className="border-t border-line/70">
              <td className="px-4 py-2.5"><Link href={`/repair/${slug(m)}`} className="font-semibold hover:text-teal-700 hover:underline">{m}</Link></td>
              <td className="px-4 py-2.5 text-right font-semibold">{(prices[m][f].length > 1 ? "from " : "") + money(lowest(m, f)!)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const pick = (list: string[]) => list.filter((m) => prices[m])

export type Guide = {
  slug: string
  title: string
  description: string
  date: string
  read: string
  Body: () => JSX.Element
}

export const GUIDES: Guide[] = [
  {
    slug: "how-to-choose-phone-case-and-screen-protector",
    title: "How to choose a phone case and screen protector that actually protect",
    description: "A case and screen protector only help if they fit your exact model and work together. What to look for, what to skip, and the fitting mistakes to avoid.",
    date: "2027-01-01",
    read: "5 min read",
    Body: () => {
      return (
        <>
          <p>
            Most cracked screens I see were not unprotected phones — they were phones with a case that was too thin, a screen protector that had already cracked weeks earlier, or a case and protector that fought each other until one of them lifted. A good case and protector together cost far less than a <Link href="/guides/iphone-screen-repair-cost-melbourne">screen replacement</Link>, but only if you choose them for your exact phone and the way you actually use it. Here is what I look for.
          </p>

          <h2>Start with the exact model</h2>
          <p>
            Cases and protectors are not interchangeable between similar models. A case for a standard model will not sit properly on the Pro or Plus version, camera cut-outs move every generation, and buttons and charging ports shift by millimetres that matter. Check your exact model in Settings before you buy — on an iPhone it is under General, then About; on a Samsung Galaxy it is under About phone. If the listing just says it fits a whole series, be suspicious.
          </p>
          <p>
            This matters even more for screen protectors. A protector cut slightly too wide will lift at the edges when the case goes on, and one cut too narrow leaves the curved edge of the glass exposed, which is exactly where cracks usually start.
          </p>

          <h2>What makes a case protective</h2>
          <ul>
            <li><b>A raised lip around the screen.</b> Lay the phone face down on a flat table: the case edge, not the glass, should touch the surface. That small lip is what saves the screen in a flat landing.</li>
            <li><b>Raised protection around the cameras.</b> Camera lenses stick out on most modern phones. The case should sit proud of the lenses, or have a raised ring around them, so the lenses are not the first thing to hit the ground.</li>
            <li><b>Some give in the corners.</b> Corners usually hit first. A case with slightly softer, thicker corners absorbs more of the impact than a hard shell of the same thickness. Very thin &quot;barely there&quot; cases mostly protect against scratches, not drops.</li>
            <li><b>A grip you can actually hold.</b> The best case is the one that stays on the phone. If it is slippery, bulky in your pocket or hard to get out of a car mount, you will take it off — and that is when phones get dropped.</li>
            <li><b>Buttons and ports that still work properly.</b> Mushy buttons, a charging cut-out too small for your cable, or a case that blocks wireless charging will annoy you every day. If you use magnetic chargers or mounts, check the case is made for them rather than hoping it works through a thick back.</li>
          </ul>
          <p>
            Be wary of drop-height claims on the box. There is no single standard behind most of them, and a phone can survive a big drop onto carpet and crack from a short fall onto tiles. Judge a case by the lip, the corners and the fit, not the marketing number.
          </p>

          <h2>Tempered glass or film?</h2>
          <p>
            For most people I recommend a tempered glass screen protector. It feels like the screen itself, resists scratches from keys and coins, and when it takes a hit it cracks instead of your screen — that crack is the protector doing its job, and it is cheap to replace. Look for one described as case-friendly, meaning it is cut slightly smaller so the case lip does not push its edges up.
          </p>
          <p>
            Thin plastic film still has a place. On phones with strongly curved screen edges, film wraps around the curve where flat glass cannot, and some people prefer it because it adds almost no thickness. The trade-off is that film scratches more easily, feels less smooth, and gives less protection against a direct impact.
          </p>
          <p>
            Matte and privacy protectors are a matter of taste, with real trade-offs: matte cuts glare but can make the screen look slightly grainy, and privacy glass dims the screen from the side but also makes it darker and less clear straight on. If you choose either, expect to turn your brightness up, which uses more battery.
          </p>

          <h2>Two fit problems to check</h2>
          <h3>Under-screen fingerprint readers</h3>
          <p>
            Many Samsung Galaxy and other Android phones read your fingerprint through the display. A thick or poorly fitted protector can make unlocking slower or unreliable. If that happens, first re-register your fingerprint with the protector on — that fixes it most of the time. If it is still poor, the protector itself is the problem, and a thinner one made for your exact model is the answer. <Link href="/guides/samsung-galaxy-screen-repair-cost-melbourne">This guide</Link> explains why Galaxy screens cost what they do if the worst happens anyway.
          </p>
          <h3>Case and protector lifting each other</h3>
          <p>
            If the edges of your protector keep lifting or bubbling a day after fitting, the case is usually pushing on it. That is a sizing mismatch, not bad luck. A case-friendly protector, fitted before the case goes on and left to settle, solves most of it. Dust trapped underneath causes the other common failure — a bubble that never goes away — so fit the protector in a steamy bathroom after a shower, clean the screen properly first, and use the dust-removal sticker most kits include.
          </p>

          <h2>When to replace them</h2>
          <p>
            A cracked screen protector should be replaced promptly. Once it has cracked, it has spent its protection, the cracks can let grit scratch the real screen underneath, and loose edges catch on pockets and lift further. The same goes for a case that has stretched, split at a corner or gone loose — a loose case can pop off in the very drop it was meant to soften. And if the back of your phone is already cracked, a case holds the glass together and keeps shards away from your hand while you decide; <Link href="/guides/cracked-back-glass-leave-it-or-fix-it">this guide</Link> covers when that can wait and when it cannot.
          </p>
          <p>
            One more habit worth having: take the case off every few weeks and wipe out the grit that collects inside it. Sand trapped between a case and the phone scratches the back and frame slowly, and it is the most common damage I see on phones that were &quot;always in a case&quot;.
          </p>

          <h2>Quick checklist</h2>
          <ul>
            <li>Confirm your exact model in Settings before buying either item.</li>
            <li>Choose a case with a raised lip around the screen and cameras.</li>
            <li>Look for thicker, slightly softer corners rather than the thinnest shell.</li>
            <li>Pick a case-friendly tempered glass protector for most phones; film for strongly curved edges.</li>
            <li>Check wireless charging, magnetic mounts, buttons and your charging cable all still work.</li>
            <li>Fit the protector on a properly cleaned, dust-free screen, then put the case on.</li>
            <li>Re-register your fingerprint if unlocking feels slower with the protector on.</li>
            <li>Replace a cracked protector and a loose or split case straight away.</li>
            <li>Take the case off now and then and clean out trapped grit.</li>
          </ul>

          <h2>Good to know</h2>
          <p>
            No case or protector makes a phone unbreakable. They shift the odds in your favour for the common drops — off a bench, out of a pocket, onto tiles — but a corner landing on concrete can still crack a screen through both. If that happens, <Link href="/guides/cracked-screen-safe-to-keep-using">this guide</Link> explains which cracks are safe to live with for a while and which become urgent, and the <Link href="/prices">price page</Link> shows what a repair would cost for your model. If you are choosing between screen options after a repair, <Link href="/guides/oled-vs-lcd-replacement-screens">OLED vs LCD</Link> is worth a read before you decide.
          </p>
          <p>
            Cracked screen, or not sure which case or protector suits your phone? I come to your home or work in Kilsyth and Melbourne&apos;s eastern and south-eastern suburbs, most repairs are done the same day, there&apos;s no travel fee and every repair has a {SITE.warranty}-day warranty. <Link href="/book">Book a repair</Link>, <Link href="/book?mode=quote">ask for a quote</Link> or call {SITE.phone}.
          </p>
        </>
      )
    },
  },
  {
    slug: "cracked-back-glass-leave-it-or-fix-it",
    title: "Cracked back glass? Leave it or fix it",
    description: "A cracked back panel is not always urgent, but it is not just cosmetic either. When a case is enough, when to fix it, and what back glass replacement costs.",
    date: "2026-12-18",
    read: "5 min read",
    Body: () => {
      const iphoneModels = pick(["iPhone 17 Pro Max", "iPhone 17 Pro", "iPhone 17", "iPhone 16 Pro Max", "iPhone 16 Pro", "iPhone 16", "iPhone 15 Pro Max", "iPhone 15 Pro", "iPhone 15", "iPhone 14 Pro", "iPhone 14", "iPhone 13", "iPhone 12", "iPhone 11"])
      const galaxyModels = pick(["Galaxy S25 Ultra", "Galaxy S25", "Galaxy S24 Ultra", "Galaxy S24", "Galaxy S23 Ultra", "Galaxy S23", "Galaxy S22", "Galaxy S21"])
      return (
        <>
          <p>
            The screen survived the drop, but the back of the phone did not. It happens a lot: the phone lands flat, the display is fine, and the glass panel on the back is a spider web. The first question I get is whether it matters. The honest answer is that a cracked back is usually less urgent than a <Link href="/guides/cracked-screen-safe-to-keep-using">cracked screen</Link> — but it is not purely cosmetic either. Here is how to decide whether to leave it, cover it, or get it fixed.
          </p>

          <h2>When you can leave it for now</h2>
          <p>
            If the crack is a hairline or a small corner crack, no glass is missing or lifting, the cameras are untouched and everything still works, you can usually keep using the phone while you decide. Put a case on it straight away. A case holds the cracked glass together, keeps shards away from your hand, and stops the edges catching on your pocket and spreading.
          </p>
          <p>
            Clear tape over the crack does a similar job if you do not have a case handy. Neither is a repair, but both buy you time safely — as long as none of the warning signs below apply.
          </p>

          <h2>When it should be fixed sooner</h2>
          <ul>
            <li><b>Glass is flaking, lifting or missing.</b> Loose shards can cut your hand, and a hole in the back lets dust and moisture straight onto the battery and circuit board.</li>
            <li><b>The crack reaches a camera lens.</b> A cracked lens cover lets dust and moisture into the camera, and photos can go hazy. Fixing the back early can save the camera itself.</li>
            <li><b>Wireless charging has stopped or become unreliable.</b> The charging coil sits just under the back glass. A hard drop can damage it, and loose glass over it does not help.</li>
            <li><b>The back is bulging or the phone rocks on a flat table.</b> That can be a swollen battery pushing the panel out, not just crack damage. Stop charging it and get it checked.</li>
            <li><b>It got wet.</b> A cracked back breaks the seal that keeps water out. Even rain or a splash can get inside far more easily than it should. <Link href="/guides/phone-dropped-in-water-what-to-do">This guide</Link> explains what to do with a wet phone.</li>
            <li><b>You are about to sell or trade it in.</b> A cracked back is one of the first things buyers and trade-in programs check, and it usually lowers the offer by more than the repair costs. Compare the two figures before deciding — <Link href="/guides/how-to-wipe-phone-before-selling-or-trading-in">this guide</Link> covers preparing a phone for sale.</li>
          </ul>

          <h2>Why the back glass matters more than it looks</h2>
          <p>
            On most modern phones the back panel is glass for a reason: wireless charging does not work through a metal back. Under that glass sit the wireless charging coil, the battery and, on many models, the antennas. The panel also helps seal the phone against dust and water. Once it is cracked, that seal is broken, the phone is weaker against the next drop, and cracks tend to spread with heat, cold and everyday knocks — a hot car dashboard in summer is often all it takes.
          </p>
          <p>
            The other thing people forget is the camera. The lenses sit in or beside the back glass, so a crack that looks harmless can creep across a lens over time. Checking that early is worthwhile.
          </p>

          <h2>What back glass replacement costs</h2>
          <p>
            Prices below come straight from my live price list, with parts, labour and coming to your home included — there is no travel fee on top. If your model is not listed, every model is on the <Link href="/prices">price page</Link>, or <Link href="/book?mode=quote">ask for a quote</Link> and I will confirm the price before any work starts.
          </p>
          <h3>iPhone back glass prices</h3>
          <PriceTable f="Back glass" label="Back glass replacement" models={iphoneModels} />
          <h3>Samsung Galaxy back glass prices</h3>
          <PriceTable f="Back glass" label="Back glass replacement" models={galaxyModels} />
          <p>
            Galaxy back panels are generally cheaper to replace than iPhone ones, which makes most Galaxy phones an easy yes. On an older iPhone, weigh the repair against what the phone is worth and how the battery is holding up — if the battery is tired too, doing both in one visit is often good value. <Link href="/guides/is-it-worth-replacing-iphone-battery">This guide</Link> helps you check battery health. And if the front screen is cracked as well, I check the whole phone when I arrive and confirm the total before starting, so there are no surprises.
          </p>

          <h2>Quick checklist</h2>
          <ul>
            <li>Is any glass flaking, lifting or missing?</li>
            <li>Does the crack reach a camera lens?</li>
            <li>Does wireless charging still work, if you use it?</li>
            <li>Is the back flat, with no bulging?</li>
            <li>Has it stayed dry since the crack?</li>
            <li>Have you backed up your photos and data?</li>
            <li>If glass is loose, the crack reaches a lens, wireless charging has stopped, the back is bulging, or the phone has got wet, get it checked sooner rather than later. Otherwise, a case and a bit of time to decide is fine.</li>
          </ul>

          <h2>Good to know</h2>
          <p>
            A repaired phone should not be treated as water resistant the way it was when it left the factory. The original factory seal is broken during any back glass repair, so keep it away from pools and heavy rain even if the model was originally rated for water resistance.
          </p>
          <p>
            After the repair, a decent case is the cheapest insurance there is — most cracked backs I see come from a single flat landing on concrete or tiles, exactly the drop a case is made for.
          </p>
          <p>
            Cracked back glass, or not sure whether yours can wait? I come to your home or work in Kilsyth and Melbourne&apos;s eastern and south-eastern suburbs, most repairs are done the same day, there&apos;s no travel fee and every repair has a {SITE.warranty}-day warranty. <Link href="/book">Book a repair</Link>, <Link href="/book?mode=quote">ask for a quote</Link> or call {SITE.phone}.
          </p>
        </>
      )
    },
  },
  {
    slug: "samsung-galaxy-screen-repair-cost-melbourne",
    title: "How much does a Samsung Galaxy screen repair cost in Melbourne?",
    description: "Real Samsung Galaxy screen replacement prices by model, why Galaxy screens cost what they do, and how to tell if yours is worth fixing.",
    date: "2026-12-11",
    read: "5 min read",
    Body: () => {
      const sModels = pick(["Galaxy S26 Ultra", "Galaxy S26", "Galaxy S25 Ultra", "Galaxy S25", "Galaxy S24 Ultra", "Galaxy S24", "Galaxy S23 Ultra", "Galaxy S23", "Galaxy S22 Ultra", "Galaxy S22", "Galaxy S21 Ultra", "Galaxy S21", "Galaxy S20 FE"])
      const aModels = pick(["Galaxy A56", "Galaxy A36", "Galaxy A55", "Galaxy A35", "Galaxy A25", "Galaxy A54", "Galaxy A34", "Galaxy A53", "Galaxy A16 5G"])
      const r = range("Screen", [...sModels, ...aModels])
      return (
        <>
          <p>
            If you have cracked the screen on a Samsung Galaxy, the first thing you want to know is what it will cost to fix. The honest answer is that it depends mostly on which Galaxy you have. {r ? <>At Phone Time, Galaxy screen replacements for the popular models below currently range from <b className="tnum">{money(r.min)}</b> to <b className="tnum">{money(r.max)}</b></> : <>Galaxy screen prices vary a lot by model</>}, with parts, labour and coming to your home included — there is no travel fee on top.
          </p>
          <p>
            These prices come straight from my live price list, so they stay current. If your model is not listed here, every model is on the <Link href="/prices">price page</Link>, or you can <Link href="/book?mode=quote">ask for a quote</Link> and I will confirm the price before any work starts.
          </p>

          <h2>Galaxy S series screen prices</h2>
          <PriceTable f="Screen" label="Screen replacement" models={sModels} />
          <p>
            The Ultra models sit at the top of the range because their screens are larger, brighter and more advanced, and the part itself costs more. A standard Galaxy S screen is usually a good step cheaper than the Ultra from the same year.
          </p>

          <h2>Galaxy A series screen prices</h2>
          <PriceTable f="Screen" label="Screen replacement" models={aModels} />
          <p>
            Galaxy A screens generally cost less than S series screens, which makes most A series phones well worth repairing. If your A model is not in the table, check the <Link href="/prices">price page</Link> — some models are priced by quote because part prices move around.
          </p>

          <h2>Why Galaxy screens cost what they do</h2>
          <h3>The display technology</h3>
          <p>
            Most Galaxy phones use AMOLED screens, where every pixel makes its own light. They look fantastic — deep blacks, bright colours — but the panel is the most expensive single part in the phone. When the glass cracks, the display underneath is often damaged too, even if you can still see a picture, so the whole screen assembly is replaced as one unit.
          </p>
          <h3>Your exact model</h3>
          <p>
            Samsung makes a lot of Galaxy models, and screens are not interchangeable between them. A Galaxy S24 screen does not fit an S24+ or an S23, and the fingerprint reader under the display has to line up exactly. That is why I always confirm your exact model before ordering a part — check Settings, then About phone, if you are not sure which one you have.
          </p>
          <h3>What else is damaged</h3>
          <p>
            A drop hard enough to crack the screen can also crack the back glass, bend the frame or damage the charging port. I check the whole phone when I arrive and confirm the total price before starting, so there are no surprises. If the frame is bent, a new screen may not sit flat or seal properly, and I will tell you that honestly rather than just fitting it.
          </p>

          <h2>Is it worth fixing?</h2>
          <p>
            For most Galaxy phones from the last five or six years, yes. A screen replacement costs a fraction of a new phone of the same quality, and you keep your photos, apps, messages and settings exactly as they were. It usually makes the most sense when the battery still lasts the day and everything else works.
          </p>
          <p>
            It is worth thinking twice if the phone is very old, the battery is worn out as well, or there is other damage on top of the screen. In that case the repair bill can approach what the phone is worth, and I will say so plainly. If the battery is tired but the phone is otherwise good, doing the screen and battery in one visit is often good value.
          </p>
          <p>
            Not sure whether your crack can wait? <Link href="/guides/cracked-screen-safe-to-keep-using">This guide</Link> explains which cracks are safe to live with for a while and which ones become urgent — black spots, coloured lines and ghost touch are the warning signs to watch for on a Galaxy.
          </p>

          <h2>Before the repair: quick checklist</h2>
          <ul>
            <li>Back up your photos and data to Google or a computer while the touch still works.</li>
            <li>Confirm your exact model in Settings, then About phone, so the right part is ordered.</li>
            <li>If glass is splintering, put clear tape over it so it does not cut your finger.</li>
            <li>Keep the phone dry — a cracked screen lets water in far more easily.</li>
            <li>Charge the phone if you can, so it can be tested properly after the repair.</li>
            <li>Note your PIN or pattern; the phone needs to be unlocked to test touch and fingerprint after fitting.</li>
          </ul>

          <h2>Good to know</h2>
          <p>
            After a screen replacement, re-register your fingerprint in Settings if it feels less responsive than before — the reader sits under the new display and sometimes needs a fresh scan to work at its best.
          </p>
          <p>
            A repaired phone should not be treated as water resistant the way it was when it left the factory. The original factory seal is broken during any screen repair, so keep it away from pools and heavy rain even if the model was originally rated for water resistance. <Link href="/guides/phone-dropped-in-water-what-to-do">This guide</Link> covers what to do if it does get wet.
          </p>
          <p>
            Cracked Galaxy screen? I come to your home or work in Kilsyth and Melbourne&apos;s eastern and south-eastern suburbs, most repairs are done the same day, there&apos;s no travel fee and every repair has a {SITE.warranty}-day warranty. <Link href="/book">Book a repair</Link>, <Link href="/book?mode=quote">ask for a quote</Link> or call {SITE.phone}.
          </p>
        </>
      )
    },
  },
  {
    slug: "cracked-screen-safe-to-keep-using",
    title: "Cracked screen? Is it safe to keep using your phone, and when does it become urgent",
    description: "A cracked screen is not always an emergency — but some cracks are. How to tell the difference, what to do right now, and when to get it fixed.",
    date: "2026-12-04",
    read: "5 min read",
    Body: () => {
      const r = range("Screen")
      return (
        <>
          <p>
            A cracked screen is the most common repair I see, and the first question is almost always the same: can I keep using it, or do I need to fix it now? The honest answer is that it depends on the crack. Some cracked screens are fine for a while. Others are a countdown to a dead phone. Here is how to tell which one you have.
          </p>

          <h2>When a cracked screen is usually OK for now</h2>
          <p>
            If the crack is a single hairline, the glass is still in one piece, the touch works everywhere and the picture looks normal, the phone is usually safe to keep using in the short term. The screen is still doing its job — it is just ugly. A lot of people live with a crack like this for weeks while they decide what to do.
          </p>
          <p>
            Even then, treat it gently. A cracked screen has lost some of its strength, so the next drop is much more likely to finish it off. And it no longer keeps water and dust out the way it used to.
          </p>

          <h2>When it becomes urgent</h2>
          <p>
            Get it fixed soon — don&apos;t wait — if you notice any of these:
          </p>
          <ul>
            <li><b>Touch is not working properly.</b> Parts of the screen don&apos;t respond, or the phone taps and swipes on its own. This is called ghost touch, and it usually gets worse, not better.</li>
            <li><b>Black spots, coloured lines or flickering.</b> That means the display underneath the glass is damaged, and it can spread until the screen goes dark.</li>
            <li><b>Glass is flaking or coming away.</b> Loose shards can cut your finger or ear, and they let dust and moisture straight inside.</li>
            <li><b>The screen is lifting away from the frame.</b> A drop can bend the frame or break the seal, and the screen can pop out completely.</li>
            <li><b>The phone is getting hot or the battery is draining fast.</b> A damaged screen can draw extra power, and heat is never a good sign.</li>
            <li><b>It got wet after the crack.</b> Even a splash can get inside through a cracked screen. <Link href="/guides/phone-dropped-in-water-what-to-do">This guide</Link> explains what to do with a wet phone.</li>
          </ul>

          <h2>What to do right now</h2>
          <ul>
            <li><b>Cover the crack with clear tape.</b> A layer of clear packing tape over the glass stops loose shards cutting your finger and keeps a bit of dust and moisture out. Replace it when it starts peeling.</li>
            <li><b>Back up your photos and data.</b> A cracked screen can stop working with no warning. Back up to iCloud or Google now, while the touch still works.</li>
            <li><b>Keep it dry.</b> Don&apos;t take a cracked phone into the bathroom, the pool or the rain. Water gets in through the crack far more easily than through an intact screen.</li>
            <li><b>Don&apos;t press hard on the crack.</b> Pressing on a cracked area can spread the damage to the display underneath.</li>
            <li><b>Skip the DIY repair kits.</b> A cheap kit and a YouTube video can turn a simple screen replacement into a broken connector or a phone that won&apos;t turn on. It usually ends up costing more than the repair would have.</li>
          </ul>

          <h2>Will the crack get worse?</h2>
          <p>
            Usually, yes. Glass cracks spread with heat, cold and everyday knocks — a phone left on a hot car dashboard in summer, or dropped once more, is often all it takes. Once the crack reaches the edge of the screen or crosses the display, touch problems and black spots often follow. Fixing it early is almost always cheaper than waiting until the screen stops working, because a dead screen can also mean a phone you can&apos;t back up.
          </p>

          <h2>Is it worth fixing?</h2>
          <p>
            For most phones from the last five or six years, yes. A screen replacement costs a fraction of a new phone, and you keep your photos, apps and settings exactly as they were. {r ? <>At Phone Time, iPhone screen replacements currently range from <b className="tnum">{money(r.min)}</b> to <b className="tnum">{money(r.max)}</b></> : <>Screen replacement prices vary by model</>}, with parts, labour and coming to your home included. <Link href="/guides/iphone-screen-repair-cost-melbourne">This guide</Link> breaks down iPhone screen prices by model, and every price is on the <Link href="/prices">price page</Link>. If your phone is very old or has other damage as well, I will tell you honestly if it is not worth fixing.
          </p>

          <h2>Quick checklist</h2>
          <ul>
            <li>Is the touch working everywhere, with no ghost taps?</li>
            <li>Is the picture clear, with no black spots, lines or flickering?</li>
            <li>Is the glass still in one piece, with nothing flaking off?</li>
            <li>Has it stayed dry since the crack?</li>
            <li>Have you backed up your photos and data?</li>
            <li>If you answered no to any of these, get it checked sooner rather than later.</li>
          </ul>

          <h2>Good to know</h2>
          <p>
            On newer iPhones, Settings may show an “unknown part” notice after a screen replacement. This is normal for replacement parts and does not affect how your phone works. <Link href="/guides/iphone-unknown-part-message-explained">Here&apos;s why it appears</Link>.
          </p>
          <p>
            Not sure which screen option suits your phone? <Link href="/guides/oled-vs-lcd-replacement-screens">This guide</Link> explains OLED and LCD replacement screens in plain words.
          </p>
          <p>
            Cracked screen, or worried it is about to get worse? I come to your home or work in Kilsyth and Melbourne&apos;s eastern and south-eastern suburbs, most repairs are done the same day, there&apos;s no travel fee and every repair has a {SITE.warranty}-day warranty. <Link href="/book">Book a repair</Link>, <Link href="/book?mode=quote">ask for a quote</Link> or call {SITE.phone}.
          </p>
        </>
      )
    },
  },
  {
    slug: "phone-dropped-in-water-what-to-do",
    title: "Phone dropped in water? What to do, and what not to do",
    description: "Your phone went in the pool, the sink or the toilet. What to do in the first 10 minutes, what not to do, and when it needs a repair.",
    date: "2026-11-29",
    read: "5 min read",
    Body: () => (
      <>
        <p>
          Summer in Melbourne means pools, beaches and phones in pockets that get wet. A phone that went for a swim is one of the most urgent jobs I see, because what you do in the first few minutes matters more than anything else.
        </p>
        <p>
          Most phones today have some water resistance when they leave the factory, but that resistance weakens with age, after drops, and after a screen or battery replacement. It is not a promise that your phone will survive a swim. Treat every wet phone as urgent, even if it still turns on.
        </p>

        <h2>Do this first — in the first 10 minutes</h2>
        <ul>
          <li><b>Take it out of the water straight away.</b> The longer it stays in, the further water gets inside.</li>
          <li><b>Turn it off.</b> Hold the power button and switch it off. Do not keep using it to check if it still works — power running through wet parts is what causes short circuits and corrosion.</li>
          <li><b>Take it out of the case and dry the outside.</b> Use a soft, lint-free cloth or towel. Dry the screen, the back, and around the buttons.</li>
          <li><b>Take the SIM tray out.</b> Gently remove the SIM tray and dry the area. Leave the tray out so air can get in. Keep the SIM somewhere safe and dry.</li>
          <li><b>Hold it upright and let it drain.</b> Let any water run out of the charging port and speaker holes. Do not shake it hard.</li>
          <li><b>Leave it off and let it dry.</b> Put it on a dry towel in a well-ventilated room, screen facing up, and leave it alone for at least a few hours — ideally overnight — before you try to turn it on again.</li>
        </ul>
        <p>
          If it was salt water, chlorinated pool water or soapy water, it is more urgent than fresh water. Those liquids corrode parts much faster. Rinse the outside briefly with clean fresh water only if you can do it without pushing more water inside, then dry it and get it checked as soon as you can.
        </p>

        <h2>What not to do</h2>
        <ul>
          <li><b>Don&apos;t charge it.</b> Do not plug in a cable or put it on a wireless charger while it is wet. iPhones may show a “liquid detected” warning and pause charging — that warning is there for a reason. Charging a wet phone can short the charging port and the board inside.</li>
          <li><b>Don&apos;t put it in rice.</b> Rice does not dry the inside of a phone, and small grains and dust can get stuck in the charging port and speaker. Apple specifically advises against putting an iPhone in rice.</li>
          <li><b>Don&apos;t use a hair dryer, heater or oven.</b> Hot air can push moisture further inside and damage the battery and screen.</li>
          <li><b>Don&apos;t use compressed air.</b> It can force water deeper into the phone.</li>
          <li><b>Don&apos;t press buttons repeatedly or tap the phone hard.</b> Every press can push water further in.</li>
          <li><b>Don&apos;t open it yourself.</b> Opening a phone without the right tools and adhesive usually breaks the seal and can damage the screen and battery.</li>
        </ul>

        <h2>What happens inside a wet phone</h2>
        <p>
          Water itself is not always the killer — corrosion is. Even after the outside feels dry, moisture left inside slowly corrodes connectors and the main board. That is why a phone can work fine for a day or two after a swim, then start acting up a week later.
        </p>
        <p>Watch for these signs in the days after it got wet:</p>
        <ul>
          <li>The screen flickers, has lines, or goes dark in patches.</li>
          <li>The phone charges only sometimes, or only at an angle.</li>
          <li>The speakers sound muffled or crackly.</li>
          <li>The phone gets hot, drains fast, or shuts down at 20 or 30 percent.</li>
          <li>The camera fogs up from the inside, or photos look cloudy.</li>
          <li>Face ID or the fingerprint sensor stops working.</li>
        </ul>
        <p>
          If you see any of these, stop charging it and get it checked. The sooner water damage is treated, the better the chances — cleaning and drying the inside early can save a phone that would otherwise fail later.
        </p>

        <h2>Is it worth fixing?</h2>
        <p>
          It depends on how much water got in and how quickly it was treated. A phone that was only splashed and dried quickly may need nothing more than a check and a clean. A phone that was submerged, especially in salt or pool water, may need water damage treatment, and sometimes a new screen or battery as well.
        </p>
        <p>
          I check everything when I arrive and confirm the price before starting, so there are no surprises. If the phone is not worth repairing, I will tell you that too.
        </p>
        <p>
          If the phone will not turn on at all, do not keep trying to charge it. Leave it off and book a check — repeated charging attempts can do more damage.
        </p>

        <h2>When to get it checked straight away</h2>
        <ul>
          <li>It was fully submerged, even for a few seconds.</li>
          <li>It was in salt water, pool water, soapy water or a drink other than water.</li>
          <li>It will not turn on, or it turns on and then shuts down again.</li>
          <li>You can see water under the camera lens or inside the screen.</li>
          <li>It shows a liquid warning, or it only charges sometimes.</li>
          <li>It was already cracked before it got wet — a cracked screen lets water straight inside.</li>
        </ul>

        <h2>Summer checklist</h2>
        <ul>
          <li>Keep your phone out of your pocket at the pool or beach. A bag in the shade is safer than a pocket by the water.</li>
          <li>If you are taking photos near water, use a waterproof pouch.</li>
          <li>Do not charge your phone with wet hands or a wet cable.</li>
          <li>If it does get wet, turn it off first, then dry it — do not test it by plugging it in.</li>
          <li>Back up your photos to iCloud or Google regularly, so a wet phone never means lost photos. <Link href="/guides/how-to-wipe-phone-before-selling-or-trading-in">This guide</Link> explains how to back up a phone.</li>
        </ul>

        <h2>Good to know</h2>
        <p>
          On newer iPhones, Settings may show an “unknown part” notice after a screen, battery or camera replacement. This is normal for replacement parts and does not affect function or how your phone works. <Link href="/guides/iphone-unknown-part-message-explained">Here&apos;s why it appears</Link>.
        </p>
        <p>
          Phone not charging after it got wet? <Link href="/guides/phone-not-charging-what-to-check">This guide</Link> explains what to check, and <Link href="/guides/is-it-worth-replacing-iphone-battery">this guide</Link> explains how to tell if the battery is worn out.
        </p>
        <p>
          Phone got wet, or not charging after a swim? I come to your home or work in Kilsyth and Melbourne&apos;s eastern suburbs, most repairs are done the same day, there&apos;s no travel fee and every repair has a {SITE.warranty}-day warranty. <Link href="/book">Book a repair</Link>, <Link href="/book?mode=quote">ask for a quote</Link> or call {SITE.phone}.
        </p>
      </>
    ),
  },
  {
    slug: "scam-texts-black-friday-christmas-how-to-spot",
    title: "Delivery and shopping scam texts: how to spot them on your phone before Black Friday and Christmas",
    description: "How to spot fake parcel, payment and shopping texts in Australia, what the new “Unverified” sender label means, and what to do if you clicked a link.",
    date: "2026-11-20",
    read: "6 min read",
    Body: () => (
      <>
        <p>
          Between Black Friday and Christmas, most of us are waiting on parcels, watching for deals and getting more texts than usual. Scammers know this. Fake “your parcel couldn&apos;t be delivered” and “payment failed” messages are some of the most common things customers show me on their phones at this time of year. Here is how to tell a real message from a scam, what the new “Unverified” label means, and what to do if you&apos;ve already tapped a link.
        </p>

        <h2>What scam texts look like</h2>
        <p>
          Scamwatch says scam texts often pretend to be from a government agency, a business you deal with, or even a friend or family member. They sound urgent and usually include a link to a fake website built to steal your details. The common ones around the sales season:
        </p>
        <ul>
          <li>A parcel is “on hold”, needs a small redelivery fee or needs you to confirm your address.</li>
          <li>A payment “failed” for a subscription, toll or online order.</li>
          <li>Your account has been “hacked” or “locked” and you need to log in to fix it.</li>
          <li>A fine or service cut-off unless you pay today.</li>
          <li>“Hi Mum, I&apos;ve got a new number”, followed by a request for money.</li>
        </ul>

        <h2>The warning signs</h2>
        <p>According to Scamwatch, be suspicious of any message that asks you to:</p>
        <ul>
          <li>act immediately,</li>
          <li>make a payment or transfer money,</li>
          <li>click a link or call a number given in the message, or</li>
          <li>log in with your username and password.</li>
        </ul>
        <p>
          A real delivery company or bank can still contact you by text, but you never need to use the link in the message. Open the official app, or type the website address yourself, and check there.
        </p>

        <h2>The new “Unverified” label</h2>
        <p>
          This is new this year. Scamwatch explains that from 1 July 2026, texts from businesses and organisations in Australia should show a registered, branded sender name, such as “MyGov”, instead of a number. Messages that use a sender name that isn&apos;t registered show as <b>“Unverified”</b> and are grouped together in one thread.
        </p>
        <p>
          Scamwatch says to treat “Unverified” messages with caution. A branded name is a good sign, but it&apos;s not a free pass. Scammers can still text from ordinary mobile numbers, and they can still copy the wording of a real company. The safest habit stays the same: don&apos;t tap the link, go to the app or website yourself.
        </p>

        <h2>Shopping scams are the big one</h2>
        <p>
          The ACCC reported that shopping scams were the most reported type of scam involving a financial loss in the first nine months of 2025, and it warned shoppers to watch for scams disguised as genuine Black Friday deals. Fake online shops, ads and hacked Facebook or Instagram accounts selling “fire sale” items or tickets are common. If a friend&apos;s account is suddenly selling something, call or text them to check before you pay.
        </p>
        <p>
          Prices that look too good, pressure to pay quickly and requests to pay by bank transfer, gift cards or crypto are all red flags. If you&apos;re selling an old phone after upgrading, never send a buyer a verification code. <Link href="/guides/how-to-wipe-phone-before-selling-or-trading-in">This guide</Link> covers selling safely and wiping the phone first.
        </p>

        <h2>When your phone suddenly says “SOS only”</h2>
        <p>
          This one matters to me because people often think it&apos;s a hardware fault. Scamwatch and the ACMA have warned about criminals taking over people&apos;s mobile numbers, then using the verification codes to reset passwords for banking, myGov and other accounts. Warning signs include:
        </p>
        <ul>
          <li>texts about changes to your mobile account that you didn&apos;t make,</li>
          <li>verification codes you didn&apos;t ask for,</li>
          <li>password reset emails or login alerts you didn&apos;t start, and</li>
          <li>your phone suddenly losing signal or showing “SOS only” in an area where it normally works.</li>
        </ul>
        <p>
          If those happen together, contact your bank first, then your phone provider, straight away. Don&apos;t wait to book a repair. If it&apos;s just no signal with none of the other signs, restart the phone and check with your carrier for an outage before assuming the phone is broken.
        </p>

        <h2>Clicked a link or paid? Do this now</h2>
        <p>Scamwatch recommends these steps:</p>
        <ul>
          <li><b>Call your bank or card provider immediately.</b> Ask them to stop any transactions.</li>
          <li><b>Change your passwords</b> for banking, email, government and shopping accounts, starting with your email.</li>
          <li><b>Contact IDCARE</b> on 1800 595 160 (free) if you gave out personal details. They help you make a plan.</li>
          <li><b>Report it to Scamwatch</b> at scamwatch.gov.au, and report it to the company or platform the scammer pretended to be.</li>
        </ul>
        <p>
          If you only opened the link and didn&apos;t enter anything, close the page, don&apos;t enter details, and keep your phone&apos;s software up to date. On an iPhone or Samsung, you can also block the sender and report the message as junk or spam from the Messages app.
        </p>

        <h2>Quick checklist for the sales season</h2>
        <ul>
          <li>Track parcels in the courier&apos;s or shop&apos;s own app, not through text links.</li>
          <li>Treat “Unverified” texts with caution, and don&apos;t trust a branded name on its own.</li>
          <li>Never share a verification code with anyone, including someone claiming to be your bank or telco.</li>
          <li>Check a “new number” from family by calling their old number.</li>
          <li>Pay with a card or a trusted payment method, not bank transfer or gift cards, when buying from someone new.</li>
          <li>Turn on two-factor authentication for your email, and keep your phone updated.</li>
          <li>If your phone drops to “SOS only” along with odd codes or alerts, call your bank and carrier first.</li>
        </ul>

        <h2>Good to know</h2>
        <p>
          A genuine repair business won&apos;t text you a link asking for card details before a repair. With me, you get the price upfront and pay when the job is done, by cash, card or transfer. You can see every price on the <Link href="/prices">price page</Link>.
        </p>
        <p>
          Phone actually broken, or not charging after all those deliveries? I come to your home or work in Kilsyth and Melbourne&apos;s eastern suburbs, most repairs are done the same day, there&apos;s no travel fee and every repair has a {SITE.warranty}-day warranty. <Link href="/book">Book a repair</Link>, <Link href="/book?mode=quote">ask for a quote</Link> or call {SITE.phone}.
        </p>
      </>
    ),
  },
  {
    slug: "how-to-wipe-phone-before-selling-or-trading-in",
    title: "Upgrading your phone? How to back up and wipe the old one before selling or trading in",
    description: "Step-by-step: back up, move to your new phone, sign out and erase an old iPhone or Samsung safely before you sell, trade in or hand it down.",
    date: "2026-11-13",
    read: "6 min read",
    Body: () => (
      <>
        <p>
          With Black Friday sales and Christmas coming up, a lot of people around Melbourne are getting a new phone in the next few weeks. The question I get asked most is what to do with the old one. Whether you sell it, trade it in or give it to the kids, it needs to be backed up, moved across and wiped properly first. Here is how to do it without losing anything, and without locking the next owner out.
        </p>

        <h2>Before you start</h2>
        <ul>
          <li>Charge the old phone, or keep it plugged in. A full transfer and reset can take a while.</li>
          <li>Make sure you know your Apple Account or Google and Samsung account passwords. You&apos;ll need them to sign out.</li>
          <li>Update the old phone to the latest software if you can. Transfers work best when both phones are up to date.</li>
          <li>If the screen is cracked or the battery barely lasts, read the section below on whether to fix it first.</li>
        </ul>

        <h2>Step 1: Back up the old phone</h2>
        <p>Do this even if you plan to transfer directly to the new phone. It&apos;s your safety net if something goes wrong.</p>
        <ul>
          <li><b>iPhone:</b> go to <b>Settings → [your name] → iCloud → iCloud Backup</b> and tap <b>Back Up Now</b>, or back up to a computer.</li>
          <li><b>Samsung:</b> Samsung recommends Smart Switch, found under <b>Settings → Accounts and backup → Smart Switch</b>, or the Smart Switch app on a computer. Samsung notes that hidden files and files in Secure Folder are not transferred unless you change their security settings first.</li>
        </ul>
        <p>Also check that photos are actually syncing to iCloud Photos or Google Photos, and that WhatsApp chats have their own backup turned on inside WhatsApp.</p>

        <h2>Step 2: Move everything to the new phone</h2>
        <p>
          For iPhone to iPhone, Quick Start is the easiest way: turn the new iPhone on, hold it next to the old one and follow the steps. For Samsung to Samsung, Smart Switch does the same job with a cable or wirelessly. Going between iPhone and Android is possible too, but some things like messages and app data may not come across, so check before you wipe anything.
        </p>
        <p>Before moving on, open the new phone and check your photos, contacts, messages and banking apps are all there. Some banking and authenticator apps need to be set up again on the new phone, so do that while the old one still works.</p>

        <h2>Step 3: Sign out and erase the old phone</h2>
        <h3>iPhone</h3>
        <ul>
          <li>If you have an Apple Watch paired with it, unpair the watch first.</li>
          <li>Go to <b>Settings → General → Transfer or Reset iPhone → Erase All Content and Settings</b>.</li>
          <li>Enter your passcode and Apple Account password when asked. This signs you out of iCloud and turns off Find My, which removes Activation Lock so the next owner can set it up.</li>
          <li>Once it&apos;s finished, the phone shows the Hello screen. Leave it there.</li>
        </ul>
        <p>If you use an eSIM, it moves to the new iPhone during setup or is removed when you erase. If you&apos;re not sure, check with your carrier before erasing. A physical SIM card should simply be taken out.</p>

        <h3>Samsung Galaxy</h3>
        <ul>
          <li>Remove your Google account: <b>Settings → Accounts and backup → Manage accounts</b>, choose the Google account and tap <b>Remove account</b>. Repeat for each account.</li>
          <li>Then reset: <b>Settings → General management → Reset → Factory data reset → Reset → Delete all</b>, and enter your Samsung account password if asked.</li>
          <li>Take out the SIM card and any microSD card. Samsung points out that a factory reset does not erase the SD card.</li>
        </ul>
        <p>
          Samsung warns that if you reset while still signed in to a Google account, the phone may ask for that Google account during the next setup. This is Factory Reset Protection, and it&apos;s the most common reason a second-hand Android phone can&apos;t be used by its new owner.
        </p>

        <h2>Already handed the phone over?</h2>
        <p>
          If you forgot to wipe an iPhone before giving it away, sign in at iCloud.com or use the Find My app on another device to erase it and then remove it from your account. For Android, Google&apos;s Find Hub (formerly Find My Device) can erase a phone remotely if it&apos;s still online. Then change your important passwords to be safe.
        </p>

        <h2>Should you fix it before you sell?</h2>
        <p>
          A cracked screen, shattered back or tired battery usually lowers what buyers and trade-in programs will offer. Whether a repair pays for itself depends on your model and the offer you&apos;re getting, so compare the two. For example, a screen is <Price m="iPhone 13" f="Screen" /> for an iPhone 13 and a battery is <Price m="iPhone 14" f="Battery" /> for an iPhone 14. Every model is on the <Link href="/prices">price page</Link>, or <Link href="/book?mode=quote">ask for a quote</Link> and I&apos;ll give you the price upfront.
        </p>
        <p>
          On newer iPhones, Settings may show an “unknown part” notice after a battery, screen or camera replacement. This is normal for replacement parts and does not affect function or how your phone works. Apple notes it can affect trade-in value, so if you&apos;re trading in with Apple, ask me about the options first. <Link href="/guides/iphone-unknown-part-message-explained">Here&apos;s why the notice appears</Link>.
        </p>
        <p>
          If the old phone is going to a family member instead, a new battery is often all it needs. <Link href="/guides/is-it-worth-replacing-iphone-battery">This guide</Link> explains how to check battery health.
        </p>

        <h2>Selling privately? Watch for scams</h2>
        <ul>
          <li>Never send a verification code to a buyer. Codes sent to your phone are only for you.</li>
          <li>Be wary of buyers who want to pay with a link, “overpay” or send a courier you didn&apos;t arrange.</li>
          <li>Meet somewhere public, and only hand over the phone once you&apos;ve actually received the money.</li>
          <li>Wipe the phone yourself before the sale. Don&apos;t let a buyer “check” it while it&apos;s still signed in.</li>
        </ul>

        <h2>Quick checklist</h2>
        <ul>
          <li>Back up to iCloud, Google or Smart Switch.</li>
          <li>Transfer to the new phone and check photos, contacts, messages and banking apps.</li>
          <li>Unpair your Apple Watch, or remove your Google account on Android.</li>
          <li>Erase All Content and Settings, or Factory data reset.</li>
          <li>Remove the SIM and any SD card.</li>
          <li>Fix cracks or a worn battery first if it gets you a better price.</li>
        </ul>
        <p>
          Old phone won&apos;t turn on, or the screen is too broken to back it up? That&apos;s often fixable. I come to your home or work, most repairs are done the same day, there&apos;s no travel fee and every repair has a {SITE.warranty}-day warranty. <Link href="/book">Book a repair</Link> or call {SITE.phone}.
        </p>
      </>
    ),
  },
  {
    slug: "phone-overheating-in-summer-what-to-do",
    title: "Phone overheating in summer? What to do, and what not to do",
    description: "Why phones overheat on hot Melbourne days, how to cool one down safely, how heat wears out the battery, and when it needs a repair.",
    date: "2026-11-06",
    read: "5 min read",
    Body: () => (
      <>
        <p>
          Every summer I get calls from people whose phone has suddenly gone dark, stopped charging or shown a temperature warning. Most of the time the phone is fine once it cools down, but heat does real, lasting damage to batteries. Here is what is going on and what to do about it.
        </p>

        <h2>Why phones overheat</h2>
        <p>
          Apple says iPhones are designed to work best in ambient temperatures between 0°C and 35°C. On a Melbourne summer day that limit is easy to pass, and a phone left on a car dashboard or in direct sun gets much hotter than the air around it.
        </p>
        <p>The most common causes I see:</p>
        <ul>
          <li>Leaving the phone in a parked car, even for a short time.</li>
          <li>Using maps and charging at once on a windscreen mount in the sun.</li>
          <li>Gaming, filming video or a long video call outdoors.</li>
          <li>Charging under a pillow or blanket, or inside a thick case.</li>
          <li>An old or swollen battery that heats up more than it should.</li>
        </ul>

        <h2>What your phone does when it gets too hot</h2>
        <p>Phones protect themselves. According to Apple, an iPhone that gets too hot may:</p>
        <ul>
          <li>slow down or stop charging,</li>
          <li>dim the screen or turn it black,</li>
          <li>weaken the mobile signal while the radios go into a low-power state,</li>
          <li>turn off the camera flash for a while, and</li>
          <li>slow down apps that need a lot of power.</li>
        </ul>
        <p>
          If it gets hotter still, the screen shows a warning that the iPhone needs to cool down before you can use it. Samsung and other Android phones have similar protections, and may show a warning and limit charging or performance until they cool.
        </p>
        <p>These are safety features, not faults. They switch off on their own once the phone is back at a normal temperature.</p>

        <h2>How to cool a hot phone safely</h2>
        <ul>
          <li>Move it out of the sun and somewhere cooler, like the shade or indoors.</li>
          <li>Unplug the charger and take it off any wireless charger.</li>
          <li>Take it out of the case so heat can escape.</li>
          <li>Close the app that was working hard, or turn the phone off.</li>
          <li>Give it time. Fifteen to thirty minutes in a cool room is usually enough.</li>
        </ul>

        <h2>What not to do</h2>
        <ul>
          <li><b>Don&apos;t put it in the fridge or freezer.</b> Sudden cold can cause condensation inside the phone, which is how water damage starts.</li>
          <li><b>Don&apos;t hold it under the tap or wrap it in ice.</b> Water resistance weakens as phones age and after drops, so even a “waterproof” phone can let moisture in.</li>
          <li><b>Don&apos;t aim an air conditioner vent or hair dryer at it.</b> Let it cool gradually instead.</li>
          <li><b>Don&apos;t keep using it while it&apos;s hot.</b> Wait until it feels normal to the touch.</li>
        </ul>

        <h2>How heat wears out the battery</h2>
        <p>
          This is the part most people don&apos;t realise. Apple describes 16°C to 22°C as the ideal comfort zone for its devices, and warns that exposing it to temperatures above 35°C can permanently damage battery capacity, with charging in that heat making it worse. That damage doesn&apos;t come back when the phone cools down. A phone that bakes in the car every week will lose battery health much faster than one kept in a pocket or bag.
        </p>
        <p>
          Apple also notes that charging in some cases can create extra heat. If your phone gets hot while charging, take the case off first.
        </p>

        <h2>When it&apos;s more than just the weather</h2>
        <p>Get the phone checked if any of these happen:</p>
        <ul>
          <li>It gets hot sitting on a table doing nothing, in a cool room.</li>
          <li>It shuts down at 20 or 30 percent, or drains far faster than it used to.</li>
          <li>The screen is lifting, the back is bulging, or the phone rocks on a flat surface. That can be a swollen battery, so stop charging it and don&apos;t press on it.</li>
          <li>It only charges when cold, or shows a liquid warning after you tried to cool it with water.</li>
        </ul>
        <p>
          Most of these come down to the battery. A replacement is usually a quick job done at your home or work, for example <Price m="iPhone 13" f="Battery" /> for an iPhone 13, <Price m="iPhone 15" f="Battery" /> for an iPhone 15 or <Price m="Galaxy S23" f="Battery" /> for a Galaxy S23. Every model is on the <Link href="/prices">price page</Link>, and <Link href="/guides/is-it-worth-replacing-iphone-battery">this guide</Link> explains how to tell if your battery is worn out.
        </p>
        <p>
          If moisture got in, water damage treatment is available for most models, and the sooner it&apos;s looked at, the better the chances.
        </p>

        <h2>Summer checklist</h2>
        <ul>
          <li>Never leave your phone in a parked car, including the glovebox.</li>
          <li>Keep it out of direct sun at the beach, pool or park. A bag in the shade is fine.</li>
          <li>Point the car air vent at a windscreen mount, or mount the phone low and out of the sun.</li>
          <li>Charge somewhere cool and open, not under a pillow or in a hot car.</li>
          <li>Take a thick case off when charging or gaming for long periods.</li>
          <li>Check <b>Settings → Battery → Battery Health</b> before summer. Below 80%, a new battery will cope with hot days much better.</li>
        </ul>

        <h2>Good to know</h2>
        <p>
          On newer iPhones, Settings may show an “unknown part” notice after a battery, screen or camera replacement. This is normal for replacement parts and does not affect function or how your phone works. <Link href="/guides/iphone-unknown-part-message-explained">Here&apos;s why it appears</Link>.
        </p>
        <p>
          Phone getting hot or the battery not lasting? I come to you, most repairs are done the same day, there&apos;s no travel fee and every repair has a {SITE.warranty}-day warranty. <Link href="/book">Book a repair</Link> or <Link href="/book?mode=quote">ask for a quote</Link>.
        </p>
      </>
    ),
  },
  {
    slug: "iphone-unknown-part-message-explained",
    title: "Why your iPhone says “Unknown Part” after a repair",
    description: "What the Unknown Part message means after a screen, battery or camera replacement, why Apple shows it, whether it affects your phone, and your options.",
    date: "2026-10-30",
    read: "5 min read",
    Body: () => (
      <>
        <p>
          After a screen, battery or camera replacement, some iPhones show a message such as “Unable to verify this iPhone has a genuine Apple display” or list the part as <b>Unknown Part</b> in Settings. It can look worrying, so here is what is actually going on, explained as objectively as I can.
        </p>

        <h2>Why the message appears</h2>
        <p>
          Apple gives many iPhone parts their own serial number and links them to the phone&apos;s main board. When Apple, or a repairer using Apple&apos;s own system, fits a new genuine part, the part is registered to that specific phone.
        </p>
        <p>When the phone can&apos;t confirm that link, it labels the part as Unknown. According to Apple, that happens when the replacement part:</p>
        <ul>
          <li>isn&apos;t a genuine Apple part,</li>
          <li>hasn&apos;t been verified and linked to the phone after the repair,</li>
          <li>has been modified or can&apos;t be verified, or</li>
          <li>isn&apos;t working as expected.</li>
        </ul>
        <p>So the message is about the part&apos;s origin and registration, not a sign that the repair was done badly. Even a genuine Apple part taken from another iPhone can show it if it hasn&apos;t been linked to your phone.</p>

        <h2>Which iPhones and parts show it</h2>
        <ul>
          <li><b>Battery:</b> iPhone XR, XS, XS Max, SE (2nd and 3rd gen) and later.</li>
          <li><b>Display:</b> iPhone 11 and later.</li>
          <li><b>Front and rear cameras:</b> iPhone 12 and later.</li>
        </ul>
        <p>On iOS 15.2 and later you can see the history in <b>Settings → General → About → Parts and Service History</b>.</p>

        <h2>When you&apos;ll see it</h2>
        <p>
          Apple shows a notification the first time you unlock the iPhone after the repair, and again about five days later. So in practice, most people see it once or twice in the first week, often after restarting the phone. After that it stays quietly in Settings and doesn&apos;t keep popping up.
        </p>

        <h2>Does it affect the phone?</h2>
        <p>The message itself doesn&apos;t stop anything working. Calls, apps, the camera, touch and charging all work as normal. To be fully transparent, a few extras can depend on the part and how it&apos;s fitted:</p>
        <ul>
          <li><b>Battery Health percentage</b> may not show with a non-Apple battery.</li>
          <li><b>True Tone and auto-brightness</b> can be affected with some replacement screens.</li>
          <li><b>Trade-in value</b> may be lower, as Apple notes Unknown parts can reduce it.</li>
        </ul>
        <p>Before the repair I&apos;ll tell you which of these applies to your model and the part you choose, so there are no surprises.</p>

        <h2>Can the message be avoided?</h2>
        <p>
          Sometimes, yes. For some models and parts there are options that don&apos;t show the message, for example batteries fitted with the original battery&apos;s chip transferred across, or replacement parts made to keep Battery Health and True Tone working. These usually cost a bit more and aren&apos;t available for every model or part. Ask me when you book and I&apos;ll tell you what&apos;s possible for your phone.
        </p>

        <h2>If it really matters to you</h2>
        <p>
          If you want every part to show as Genuine, an Apple Store or Apple Authorised Service Provider is the right choice. They fit genuine parts and register them to your phone. It usually costs more and often means booking ahead or leaving the phone with them, but the part history will show Genuine. Newer iPhones (12 and later, on iOS 18) also have a Repair Assistant that can register genuine Apple parts.
        </p>
        <p>
          For most people, a quality replacement fitted at home the same day, with a {SITE.warranty}-day warranty, is the better value. It&apos;s your choice, and I&apos;m happy to help you weigh it up.
        </p>

        <h2>In short</h2>
        <ul>
          <li>“Unknown Part” means the phone can&apos;t verify the part as a registered genuine Apple part.</li>
          <li>It usually appears after unlocking, once or twice in the first week, then stays in Settings.</li>
          <li>Your phone works normally. Some extras may depend on the part, and I&apos;ll explain before the repair.</li>
          <li>Options without the message exist for some models. Apple repair is the way to get Genuine on every part.</li>
        </ul>
        <p>Have a question about your model? <Link href="/contact">Get in touch</Link> or <Link href="/book">book a repair</Link> and add a note.</p>
      </>
    ),
  },
  {
    slug: "iphone-screen-repair-cost-melbourne",
    title: "How much does an iPhone screen repair cost in Melbourne?",
    description: "Real iPhone screen replacement prices by model, what changes the price, and how to choose between screen options.",
    date: "2026-10-30",
    read: "4 min read",
    Body: () => {
      const r = range("Screen")
      return (
        <>
          <p>
            The short answer: it depends mostly on your model. {r ? <>At Phone Time, iPhone screen replacements currently range from <b className="tnum">{money(r.min)}</b> for older models up to <b className="tnum">{money(r.max)}</b> for the newest ones</> : <>Prices range from older models to the newest ones</>}, with parts, labour and coming to your home included.
          </p>
          <h2>Prices for popular models</h2>
          <PriceTable f="Screen" label="Screen replacement" models={pick(["iPhone 11", "iPhone 12", "iPhone 13", "iPhone 14", "iPhone 14 Pro", "iPhone 15", "iPhone 15 Pro", "iPhone 15 Pro Max", "iPhone 16", "iPhone 16 Pro", "iPhone 16 Pro Max", "iPhone 17", "iPhone 17 Pro", "iPhone 17 Pro Max"])} />
          <p>Every model is listed on the <Link href="/prices">price page</Link>.</p>

          <h2>What changes the price</h2>
          <h3>Your model</h3>
          <p>Newer and larger iPhones use bigger, more advanced OLED panels, and those parts simply cost more. That is the main reason a 16 Pro Max costs more to fix than an 11.</p>
          <h3>The type of screen you choose</h3>
          <p>
            For many models there is more than one screen option, from genuine to good-value replacements. They all restore touch and display, but differ in colour accuracy, brightness, thickness and battery use. <Link href="/guides/oled-vs-lcd-replacement-screens">OLED vs LCD screens</Link> explains the difference in plain words.
          </p>
          <h3>What else is damaged</h3>
          <p>If the phone was dropped hard, the back glass or camera lens may also be cracked. I check everything when I arrive and confirm the price before starting, so there are no surprises.</p>

          <h2>Is it worth fixing?</h2>
          <p>
            For most iPhones from the last five or six years, yes. A screen repair costs a fraction of a new phone, and you keep your data, apps and settings exactly as they were. If your battery is also tired, doing both in one visit is good value. Here&apos;s <Link href="/guides/is-it-worth-replacing-iphone-battery">how to tell if the battery needs replacing</Link>.
          </p>

          <h2>What to do before the repair</h2>
          <ul>
            <li>Back up the phone to iCloud or a computer if it still works.</li>
            <li>If glass is splintering, put clear tape over it so it doesn&apos;t cut your finger.</li>
            <li>Stop using it if the screen is flickering wildly or the phone is getting hot, and get it checked.</li>
          </ul>

          <h2>Good to know</h2>
          <p>On newer iPhones, Settings may show an “unknown part” notice after a screen replacement. This is normal for replacement parts and does not affect function or how your phone works.</p>
        </>
      )
    },
  },
  {
    slug: "phone-not-charging-what-to-check",
    title: "Phone not charging? What to check before getting it repaired",
    description: "Five quick checks for an iPhone or Android phone that won't charge, and the signs that the charging port needs repair.",
    date: "2026-10-30",
    read: "4 min read",
    Body: () => (
      <>
        <p>A phone that won&apos;t charge is one of the most common problems I see, and sometimes the fix is simple. Work through these checks first.</p>

        <h2>1. Try a different cable and charger</h2>
        <p>Cables wear out near the plug, especially cheap ones. Borrow a cable and wall charger you know works. If the phone charges, you just need a new cable.</p>

        <h2>2. Look inside the port</h2>
        <p>Pocket lint packs into the charging port over time, so the cable no longer clicks in fully. Shine a torch into the port. If you see grey fluff, that is very likely the problem.</p>
        <p>To clean it, turn the phone off and gently loosen the lint with a wooden toothpick. Never use metal like pins or paper clips, which can short or bend the contacts. If it&apos;s packed in hard, I can clean it safely.</p>

        <h2>3. Restart the phone</h2>
        <p>Software can occasionally stop charging from starting. A restart costs nothing and sometimes fixes it.</p>

        <h2>4. Check for liquid warnings</h2>
        <p>iPhones may show a “liquid detected” alert and pause charging through the port. Unplug it, let it dry for a few hours, and don&apos;t put it in rice. If the alert keeps coming back, have it checked, as liquid can corrode the port over time.</p>

        <h2>5. Try wireless charging</h2>
        <p>If your phone supports it, put it on a wireless charger. If it charges wirelessly but not with a cable, the problem is almost certainly the port, not the battery.</p>

        <h2>Signs the port needs repair</h2>
        <ul>
          <li>The cable only works when held at an angle.</li>
          <li>The plug feels loose and falls out easily.</li>
          <li>Charging starts and stops when you move the phone.</li>
          <li>Nothing works, even after cleaning and with a known-good cable.</li>
        </ul>
        <p>
          A charging port repair is usually a quick job done at your place. For example, it&apos;s <Price m="iPhone 13" f="Charging port" /> for an iPhone 13 and <Price m="iPhone 15 Pro" f="Charging port" /> for an iPhone 15 Pro. Find your model on the <Link href="/prices">price page</Link>.
        </p>

        <h2>When it&apos;s the battery instead</h2>
        <p>If the phone charges but drains very quickly, shuts off at 20 or 30 percent, or the battery is swelling, the battery is the issue. <Link href="/guides/is-it-worth-replacing-iphone-battery">How to tell if your battery needs replacing</Link>.</p>
      </>
    ),
  },
  {
    slug: "is-it-worth-replacing-iphone-battery",
    title: "Is it worth replacing your iPhone battery?",
    description: "How to check iPhone battery health, the signs a battery is worn out, and when a new battery makes more sense than a new phone.",
    date: "2026-10-30",
    read: "4 min read",
    Body: () => {
      const r = range("Battery")
      return (
        <>
          <p>If your iPhone is otherwise fine, a new battery is often the cheapest way to make it feel new again. Here is how to tell whether yours needs one.</p>

          <h2>Check battery health</h2>
          <p>Open <b>Settings → Battery → Battery Health</b> (on some versions, <b>Battery Health &amp; Charging</b>). Maximum Capacity shows how much charge the battery holds compared with when it was new.</p>
          <p>Apple designs iPhone batteries to keep about 80% of their capacity after a set number of full charge cycles: around 500 cycles for iPhone 14 and earlier, and around 1000 cycles for iPhone 15 and later. Below 80%, most people notice the phone running out much sooner.</p>

          <h2>Signs it&apos;s time</h2>
          <ul>
            <li>You charge more than once a day with normal use.</li>
            <li>The phone shuts down suddenly at 10–30%, especially in the cold.</li>
            <li>It feels slow, and Battery Health mentions performance management.</li>
            <li>The screen is lifting or the back is bulging. Stop using it and get it looked at, as a swollen battery shouldn&apos;t be left in the phone.</li>
          </ul>

          <h2>What it costs</h2>
          <p>
            {r ? <>Battery replacements at Phone Time currently range from <b className="tnum">{money(r.min)}</b> to <b className="tnum">{money(r.max)}</b> depending on the model, done at your home or work.</> : <>Battery prices depend on the model.</>}
          </p>
          <PriceTable f="Battery" label="Battery replacement" models={pick(["iPhone 11", "iPhone 12", "iPhone 13", "iPhone 14", "iPhone 15", "iPhone 15 Pro", "iPhone 16", "iPhone 16 Pro"])} />

          <h2>Battery or new phone?</h2>
          <p>A new battery makes sense when the phone still gets updates, the screen and camera are fine, and you&apos;re happy with it apart from battery life. If the phone has several problems at once, compare the total repair cost with an upgrade. I&apos;ll give you an honest opinion either way.</p>

          <h2>Good to know</h2>
          <p>On newer iPhones, Settings may show an “unknown part” notice after a battery replacement. This is normal for replacement parts and does not affect function or how your phone works.</p>
        </>
      )
    },
  },
  {
    slug: "oled-vs-lcd-replacement-screens",
    title: "OLED vs LCD replacement screens: what's the difference?",
    description: "A plain-English guide to the screen options for iPhone repairs, and how to choose the right one for your budget.",
    date: "2026-10-30",
    read: "3 min read",
    Body: () => (
      <>
        <p>When you book a screen repair for a newer iPhone, you&apos;ll often see more than one option at different prices. Here is what the difference actually means for you.</p>

        <h2>Why there are options</h2>
        <p>Most iPhones from the iPhone X onwards came with OLED screens (the iPhone XR, 11 and SE models use LCD). Replacement screens for these models come in a few types, which is why the price can vary for the same phone.</p>

        <h2>OLED replacement</h2>
        <ul>
          <li>Deep, true blacks and rich colours, like the original.</li>
          <li>Thin panel, so the phone fits cases exactly as before.</li>
          <li>Uses less power, especially with dark mode.</li>
          <li>Costs more.</li>
        </ul>

        <h2>LCD replacement (sometimes called “incell”)</h2>
        <ul>
          <li>Clear and sharp for everyday use.</li>
          <li>Blacks look more grey, and colours are a little less vivid.</li>
          <li>Slightly thicker and can use a bit more battery.</li>
          <li>The most affordable way to get a working phone back.</li>
        </ul>

        <h2>Genuine screens</h2>
        <p>Some models also have a genuine option, the closest to how the phone left the factory. It is the best choice if you plan to keep the phone a long time or sell it later.</p>

        <h2>Which should you choose?</h2>
        <ul>
          <li><b>Keeping the phone for years, or it&apos;s a Pro model:</b> OLED or genuine.</li>
          <li><b>Older phone, or a phone for a child:</b> LCD is good value.</li>
          <li><b>Not sure:</b> pick “Not sure” when booking and I&apos;ll show you the options when I arrive.</li>
        </ul>
        <p>Whichever you choose, every repair has a {SITE.warranty}-day warranty. Each model&apos;s options and prices are on its page, for example the <Link href="/repair/iphone-13">iPhone 13</Link> or <Link href="/repair/iphone-14-pro">iPhone 14 Pro</Link>.</p>
      </>
    ),
  },
]

export const guideBySlug = (s: string) => GUIDES.find((g) => g.slug === s)
