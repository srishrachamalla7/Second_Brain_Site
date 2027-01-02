window.GT_FEATURES = {
  number: '07', name: 'Shop the Occasion',
  concept: 'Your customer says which event she is dressing for and when it is, and the whole shop changes colour and shows only what will reach her in time.',
  pages: {
    index: [
      { title: 'Pick your occasion', what: 'Big photo cards for Haldi, Mehendi, Sangeet, Wedding Guest and more. Tapping one re-tints the whole shop in that occasion\'s colour and filters the shelf below.', why: 'Shoppers in this category buy for an event, not a category. Starting from the event removes the "where do I even begin" stall.', sel: '#occGrid' },
      { title: 'Add the event date', what: 'A date box beside the cards. Once she enters it, the shelf shows only pieces that can be delivered to her pincode before that day.', why: 'Late delivery is the biggest fear when buying for a function. Answering it up front builds trust and prevents disappointed orders.', sel: '#whenSlot' },
      { title: 'A shelf that changes', what: 'The "Ready for your ..." rail re-sorts as she picks an occasion or date, and says how many pieces arrive in time. If some do not, it offers a WhatsApp rush request.', why: 'A shortlist feels curated by a stylist, and a short, relevant list is easier to choose from than the whole catalogue.', sel: '#readyRail' },
      { title: 'See it move reels', what: 'Your own vertical reels play silently as they scroll into view, and reels for pieces in the chosen occasion come first. Each reel with a matching product has a "Shop this look" link.', why: 'Seeing fabric swing on a real model answers "how does it fall?", which photos cannot, and it is your own content, so it feels real.', sel: '#reels' },
      { title: 'Bridal fitting', what: 'A wedding section that offers a personal fitting at the boutique or a video consultation on WhatsApp.', why: 'High-value bridal purchases need human reassurance. A booked fitting converts browsers into visitors.', sel: '.bridal' },
      { title: 'Sizes S to 5XL promise', what: 'A clear statement that every design comes in the full size range, shown as a row of size chips.', why: 'Plus-size shoppers are often ignored. Saying it plainly wins their loyalty and word of mouth.', sel: '.plus' },
      { title: 'Customer diaries', what: 'Photos and short quotes from real customers and the occasions they wore your pieces to.', why: 'Seeing someone like her in the outfit is the strongest proof for a first-time buyer.', sel: '#ugc' }
    ],
    shop: [
      { title: 'Occasion filter chips', what: 'A row of occasion chips, each with its colour dot, at the top. The page heading and the colours change with the choice.', why: 'Shopping by event matches how people actually think, so they filter sooner and leave less often.', sel: '#occChips' },
      { title: 'In my size', what: 'One tap hides everything not available in her size. If she has not set a size yet, it opens the size finder first.', why: 'Most ethnic-wear returns are size problems. Showing only her size avoids the disappointment of a sold-out click.', sel: '#mineBtn' },
      { title: 'Arrives before my date', what: 'A chip that appears once she has entered an event date. It hides anything that cannot arrive in time. Appears after a date is set.', why: 'It turns the biggest worry, late delivery, into a filter she controls.' },
      { title: 'Sort options', what: 'Recommended, price both ways, top rated and newest, in a simple dropdown.', why: 'Letting her sort by price or rating helps value-conscious shoppers decide without leaving.', sel: '#sortSel' },
      { title: 'Piece count', what: 'A live count such as "14 pieces" so she knows how long the list is.', why: 'A visible, manageable number reduces fear of an endless scroll.', sel: '#count' },
      { title: 'Product cards', what: 'Each card shows price, discount, rating, a heart to save, and honest low-stock cues.', why: 'Showing real scarcity and social proof at the card stage nudges decisions earlier.', sel: '#grid' }
    ],
    product: [
      { title: 'Photos plus a reel tile', what: 'Swipeable photos with tap to zoom. When you have a reel for this piece, a "See it move" video tile sits at the end of the gallery and plays when it scrolls into view.', why: 'Movement shows drape and flare, which are what shoppers worry about most online.', sel: '.gal' },
      { title: 'Will it arrive in time?', what: 'A card that checks the delivery date against her event and says either "Arrives by ..., before your event" or warns that it is late.', why: 'It answers the number one question for event buyers right at the moment of decision.', sel: '#evcard' },
      { title: 'Perfect for', what: 'Coloured tags that link to the occasions this piece suits, such as Sangeet or Wedding Guest.', why: 'It helps her imagine wearing it and leads her to more pieces for the same event.', sel: '.perfect' },
      { title: 'Find my size', what: 'Size buttons with a "Find my size" helper that works it out from her measurements. Sold-out sizes offer a Notify me option over WhatsApp.', why: 'A confident size pick cuts returns, and capturing a sold-out size keeps the sale alive.', sel: '#sizes' },
      { title: 'Pincode delivery check', what: 'She types her pincode and sees the delivery estimate for this piece straight away.', why: 'Knowing the date removes doubt, and doubt is the main reason people abandon a purchase.', sel: '#pin' },
      { title: 'Ask on WhatsApp', what: 'A green button that opens WhatsApp with the product and size already typed in.', why: 'Many Indian shoppers prefer to ask a person before paying. A fast reply closes the sale.', sel: '#waAsk' },
      { title: 'Trust row', what: 'Four short promises: 7-day exchange, cash on delivery, secure payment and pan-India shipping.', why: 'These sit next to the buy button to calm last-second doubts about a first purchase.', sel: '.trustrow' }
    ],
    cart: [
      { title: 'Free shipping bar', what: 'A progress bar showing how much more she needs to add for free shipping. It appears once there is something in the bag.', why: 'A visible target encourages a little extra, which lifts the order value.', sel: '.fs' },
      { title: 'Event check on every item', what: 'Each line says "Arrives before your event" or flags that it may be late, and a banner at the top sums it up. Needs an event date to be set.', why: 'It catches a late-delivery problem before she pays, not after.', sel: '.line' },
      { title: 'Change size in the bag', what: 'A size dropdown and quantity buttons on each line, plus Save for later.', why: 'Fixing a size inside the bag avoids going back and starting over.', sel: '.line .ctl' },
      { title: 'Clear order summary', what: 'MRP, what she saves, shipping and total in plain rows, with a coupon box and a delivery check.', why: 'No surprises at checkout means fewer abandoned bags.', sel: '.sum' },
      { title: 'Always-there checkout', what: 'On a phone, a bar at the bottom keeps the total and the Checkout button in reach.', why: 'The button never scrolls away, so the next step is always one thumb tap.', sel: '.cbar' }
    ]
  },
  global: [
    { title: 'Occasion and date picker', what: 'The calendar icon in the header opens the picker from any page, and a small strip then shows what she is shopping for and when.', why: 'She can change her event any time without losing her place.', sel: '#planBtn' },
    { title: 'Mini bag drawer', what: 'Adding a piece slides in a small bag from the side instead of sending her away from the page.', why: 'Keeping her on the page keeps her browsing, which means more items per order.', sel: '#bagBtn' },
    { title: 'WhatsApp button', what: 'A floating green button on every page that starts a chat with the shop.', why: 'A real person is a few seconds away, which is a big comfort for first-time buyers.', sel: '.wa-fab' },
    { title: 'Offers strip', what: 'A thin line on top reminding of free shipping, easy exchange and cash on delivery.', why: 'The three biggest worries are answered before she even scrolls.', sel: '.ann' }
  ]
};
