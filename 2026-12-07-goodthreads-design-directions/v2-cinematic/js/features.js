/* "What's special" notes for design 02, Cinematic Bridal (read by ../shared/tour.js) */
window.GT_FEATURES = {
  number: '02',
  name: 'Cinematic Bridal',
  concept: 'A dark, candlelit wine-and-gold store that makes every outfit feel like a scene from a wedding film.',
  pages: {
    index: [
      { title: 'Curtain-rise hero', what: 'On opening, red curtains part and the word "Vivaah" appears letter by letter over a bridal portrait, inside a thin gold frame. On a computer, two darker portraits sit on either side.', why: 'A first impression that feels like a film opening signals a premium house, which lets you hold your prices and attracts bridal shoppers.', sel: '.hero' },
      { title: 'Book a bridal appointment', what: 'The main button in the hero opens a short booking sheet: pick a date and choose between visiting the salon or a video consultation.', why: 'Brides rarely buy a lehenga untried; turning interest into a booked fitting is the strongest step towards a high-value sale.', sel: '.hero-cta .btn-gold' },
      { title: 'Four ceremonies, one wardrobe', what: 'As you scroll, a large photo changes for Haldi, Mehendi, Sangeet and Vivaah, each with its own text and three matching outfits to tap.', why: 'Shoppers think in events, not categories, so one wedding can become several purchases.', sel: '#chapters' },
      { title: 'Her reels in the story', what: 'In "The house of Bansal\'s", your red-curtain reel plays inside a gold frame while the family story is read. A "Shop this look" link goes to that outfit. Without autoplay (or with reduced motion) a play button shows instead.', why: 'Movement shows how fabric falls, which photos cannot, and a real model builds trust.', sel: '#storyReel' },
      { title: 'See it move strip', what: 'A row of your six reels in gold frames. Each plays quietly when it scrolls into view and stops when it leaves, with never more than two playing at once.', why: 'Short video of real pieces answers "how will it look on me?" and keeps phone visitors on the page longer.', sel: '#motion' },
      { title: 'Bridal salon and fitting', what: 'A dedicated section explains the private fitting hour, video consultation and free alterations, with a WhatsApp button and the bridal pieces underneath.', why: 'Spelling out the service removes the fear of buying a costly outfit that does not fit.', sel: '.salon' },
      { title: 'Sizes S to 5XL promise', what: 'A bold "5XL" panel lists every size and links to plus-size pieces, noting same price and extra seam allowance.', why: 'Plus-size shoppers are often ignored; saying "same price, same fabric" earns their loyalty.', sel: '.plus' }
    ],
    shop: [
      { title: 'Category chips', what: 'A scrolling row of categories (suit sets, anarkali, bridal and more) stays under the header so shoppers can jump straight to what they want.', why: 'Fewer taps to the right shelf means fewer shoppers leaving in frustration.', sel: '#cats' },
      { title: 'Occasion filter', what: 'A dropdown narrows the collection by occasion: wedding guest, sangeet, office, everyday.', why: 'Most people shop for an event; this answers "what do I wear to X?" in one tap.', sel: '#occSel' },
      { title: 'In my size toggle', what: 'Once a shopper has found her size, this switch hides every piece that is not available in it.', why: 'Seeing only what fits avoids the disappointment of falling for a piece that is sold out in her size.', sel: '#mySizeBtn' },
      { title: 'Cards that show the look', what: 'Each card shows the photo, price, any discount, rating and a heart to save it for later. The first picture changes to a second view on hover.', why: 'Enough information on the card, plus saving for later, brings people back to buy.', sel: '#grid .card' },
      { title: 'Honest result count', what: 'The line above the grid says how many pieces match the current filters.', why: 'Knowing the size of the choice keeps shoppers oriented and in control.', sel: '#count' },
      { title: 'Sort options', what: 'Sort by featured, new arrivals, top rated or price.', why: 'Letting shoppers order the list their way helps budget-minded buyers decide faster.', sel: '#sortSel' }
    ],
    product: [
      { title: 'Swipe-and-zoom gallery', what: 'A large photo gallery you swipe through, with thumbnails and a tap-to-zoom view for the embroidery.', why: 'Seeing fabric and detail up close is the closest thing to touching it in the shop.', sel: '#gal' },
      { title: 'Size picker', what: 'Sizes S to 5XL appear as buttons; sold-out sizes are crossed out so nobody picks one that is not there.', why: 'Clear stock status builds trust and avoids order cancellations.', sel: '#sizes' },
      { title: 'Find my size', what: 'A guided tool: enter body measurements or your usual size in another brand, and it recommends a size and remembers it for the whole store.', why: 'Most returns in ethnic wear are size problems; a confident size pick reduces them.', sel: '#openFms' },
      { title: 'Delivery estimate', what: 'Type a pincode to see the delivery dates and whether cash on delivery is available.', why: 'Knowing the date before paying removes one of the biggest worries of online buying.', sel: '#delOut' },
      { title: 'Ask on WhatsApp', what: 'A button opens WhatsApp with the product name already written in the message.', why: 'Many of your customers prefer to ask a person first; this makes it one tap.', sel: '#waAsk' },
      { title: 'Trust row', what: 'Four small badges: secure payment, 7-day exchange, COD and shipping from Hanamkonda.', why: 'Reassurance placed beside the buy button lifts confidence at the exact moment of doubt.', sel: '.ptrust' },
      { title: 'Sticky add-to-bag bar', what: 'When the main button scrolls out of sight, a slim bar with the price and the chosen size keeps "Add to bag" within reach. It appears after you scroll down.', why: 'The buy button is always one thumb away on a phone.', sel: '#stickyBuy' }
    ],
    cart: [
      { title: 'Free-shipping progress', what: 'A bar at the top shows how much more to add for free delivery, and turns gold when reached.', why: 'A clear, close target nudges shoppers to add one more piece.', sel: '.cart-ship' },
      { title: 'Delivery date in the bag', what: 'The estimated arrival date is shown right in the bag, with a pincode box to refine it.', why: 'Shoppers who see a date they like are more likely to finish the order.', sel: '#cdel' },
      { title: 'Coupon box', what: 'A tidy "have a code?" box with your offers as tappable chips, such as WELCOME10.', why: 'Offers are discoverable without a hunt, and the box stays quiet until needed.', sel: '#cBox' },
      { title: 'Clear order summary', what: 'Subtotal, shipping, savings and total in plain lines, with no surprise fees at the end.', why: 'No hidden costs is the biggest reason people complete checkout.', sel: '.summary' },
      { title: 'Trust and reviews', what: 'Secure-payment, exchange and COD badges, plus a real customer quote about something in the bag. The quote shows once the bag has items.', why: 'Last-minute reassurance reduces abandoned bags.', sel: '.ptrust' },
      { title: 'Pairs beautifully with', what: 'Below the bag, suggested outfits that go with what was chosen.', why: 'Complete-the-look suggestions raise the average order value naturally.', sel: '#cartCtl' }
    ]
  },
  global: [
    { title: 'Mini-bag drawer', what: 'The bag icon opens a drawer from the side with your items, totals and a free-shipping bar, so shoppers never leave the page.', why: 'Keeping people where they are makes adding more items easy.', sel: '#bagBtn' },
    { title: 'WhatsApp button', what: 'A floating WhatsApp button is always in the corner for quick questions.', why: 'Personal help on the channel your customers already use turns doubts into orders.', sel: '.wa-float' },
    { title: 'Announcement line', what: 'A slim line at the top states the offer or promise, such as free delivery and COD.', why: 'Key promises are seen on every page without taking space.', sel: '.annc' }
  ]
};
