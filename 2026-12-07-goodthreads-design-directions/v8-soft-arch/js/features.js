/* "What's special" notes for design 08, Soft Arch. Read by ../shared/tour.js */
window.GT_FEATURES = {
  number: '08',
  name: 'Soft Arch',
  concept: 'A pastel, gentle shop where every photo and video sits inside an arch window, like the arched sets in your own shoots.',
  global: [
    { title: 'Your logo, front and centre', what: 'The header shows your own GoodThreads by Bansal\'s logo on its own, sized so it is easy to read, with no repeated typed name beside it.', why: 'One clear brand mark builds recognition faster than saying the name twice.', sel: '.hdr .logo' },
    { title: 'Mini bag drawer', what: 'The bag icon opens a slide-in drawer showing what she has picked and a free-shipping progress bar, so she never leaves the page she is on.', why: 'Keeping shoppers on the page they are browsing means fewer abandoned carts.', sel: '#bagBtn' },
    { title: 'WhatsApp help button', what: 'A round green button stays in the corner on every page and opens a WhatsApp chat with your team, with a message already typed.', why: 'Shoppers who are unsure about fit or colour can ask instantly, which is how your boutique already sells.', sel: '.wafab' },
    { title: 'Offers strip', what: 'A slim line at the very top repeats free shipping, easy exchange and cash on delivery.', why: 'These are the three worries that stop first-time online buyers, answered before they ask.', sel: '.ann' }
  ],
  pages: {
    index: [
      { title: 'Arch windows, one is alive', what: 'The three big arches at the top copy the arched backdrops from your shoots. Two show photos and the third plays your own reel, only while it is on screen. Tap it to pause.', why: 'Movement is the first thing the eye notices, and seeing the cloth swing makes a piece feel real.', sel: '#arches' },
      { title: 'Shop this look on the reel', what: 'The pill at the bottom of the reel arch names the piece and its price, and takes her straight to that product page.', why: 'Every video ends in a path to buy, so interest turns into a visit to the product.', sel: '.harch.reelarch .tag' },
      { title: 'Reassurance ribbon', what: 'A slowly scrolling ribbon lists free alterations, sizes S to 5XL, easy exchange, COD and delivery across India.', why: 'Your biggest promises are visible before she scrolls, which lowers the fear of buying online.', sel: '.strip' },
      { title: 'Shop by shape and occasion', what: 'Categories sit in arch-shaped tiles, and occasions are soft coloured cards, from a family chai to a sangeet.', why: 'Many shoppers know the event, not the product name; occasion browsing gets them to the right rail faster.', sel: '#catRow' },
      { title: 'Bestsellers and new arrivals', what: 'Two tabs switch the grid between bestsellers and new arrivals without reloading the page.', why: 'Showing what other women are buying is social proof, and the new tab gives returning customers a reason to come back.', sel: '#bestGrid' },
      { title: 'Soft moments reel row', what: 'A swipeable row of arch-framed clips from your own shoots. They play when in view, never more than two at once, and each one links to the piece worn. With reduced-motion settings they show a play button instead.', why: 'Short clips answer "how does it fall and move?", the question photos cannot, and they keep her on your site longer.', sel: '#moments' },
      { title: 'Sizes S to 5XL promise', what: 'A green panel shows a plus-size model in an arch and every size from S to 5XL, with a link to the plus-size range.', why: 'Telling plus-size shoppers early that they are welcome wins the customers other shops lose.', sel: '.plus' }
    ],
    shop: [
      { title: 'Category chips', what: 'Rounded chips across the top filter the shop to suit sets, plus size, bridal and so on, and the web address changes so she can share the view.', why: 'Quick filtering shortens the path to a piece she likes, and shared links bring friends straight to it.', sel: '#catChips' },
      { title: 'Occasion filter', what: 'A drop-down narrows the shop to pieces for a particular event, such as wedding or festive.', why: 'Occasion is how many women actually shop for ethnic wear, so this matches how they think.', sel: '#occSel' },
      { title: 'In my size', what: 'One tap shows only pieces available in her size. If we do not know it yet, the size finder opens first, and her size is remembered for the whole site.', why: 'Most returns in ethnic wear are size problems; hiding what does not fit saves her time and saves you returns.', sel: '#mySz' },
      { title: 'Sort', what: 'She can sort by featured, new, or price low to high and high to low.', why: 'Letting people set a budget quickly keeps them browsing instead of leaving.', sel: '#sortSel' },
      { title: 'Arch-framed product cards', what: 'Each piece has a tall photo, name, price, the discount shown clearly, and a New or Bestseller label. The heart saves it to her wishlist.', why: 'A clear price and discount at a glance builds trust, and the wishlist brings her back later.', sel: '#grid' },
      { title: 'Piece count', what: 'A line above the grid says how many pieces match, so she always knows what the filters did.', why: 'Feedback on filters stops the feeling of being lost, especially on a phone.', sel: '#cnt' }
    ],
    product: [
      { title: 'Arch gallery with zoom', what: 'Photos swipe sideways inside an arch frame, with dots underneath. Tapping a photo opens a full-screen zoom you can pinch or tap into.', why: 'Shoppers cannot touch the cloth, so being able to inspect the work closely replaces the feel of the fabric.', sel: '.gtrack' },
      { title: 'Your reel in the gallery', what: 'When a piece has one of your reels, it is the last tile in the photo row, marked "See it move". It plays when she swipes to it. Pieces without a reel do not show it.', why: 'Seeing the real model move in the real piece answers fit and drape questions that photos leave open.', sel: '.vtile' },
      { title: 'Size buttons with low-stock', what: 'Sizes are big round buttons. Sold-out sizes are crossed out with a "notify me" link, and a size with three or fewer left says exactly how many remain.', why: 'Honest stock numbers create real urgency without any pressure tricks.', sel: '#szs' },
      { title: 'Find my size', what: 'A small tool takes her measurements or her usual size and suggests the best size for this piece, then remembers it.', why: 'A confident size pick reduces returns, the biggest cost in ethnic wear.', sel: '#find' },
      { title: 'Fit meter', what: 'A bar shows how true to size the piece runs, based on what past buyers said, with a short note on the cut.', why: 'Honest fit information from other buyers builds trust and cuts size-related returns.', sel: '.fit' },
      { title: 'Delivery estimate', what: 'She types her pincode and sees the expected delivery date. It is remembered for next time.', why: 'Not knowing when it will arrive is a top reason for abandoned carts.', sel: '#dlv' },
      { title: 'Trust row and sticky bar', what: 'Four icons confirm easy exchange, cash on delivery, secure payment and India-wide shipping. On a phone, a bar with the price and Add to bag stays at the bottom while she scrolls.', why: 'Answering last-minute worries and keeping the buy button in reach lifts add-to-bag taps.', sel: '.trustrow' }
    ],
    cart: [
      { title: 'Free-shipping bar', what: 'A progress bar says how much more she needs for free shipping, and changes to "unlocked" when she gets there. It appears once the bag has items.', why: 'A visible goal nudges shoppers to add one more piece, raising order value.', sel: '.ship' },
      { title: 'Size fixed in the bag', what: 'Each line has a size drop-down. If a size is missing, the line says so and checkout will not continue until it is chosen.', why: 'Catching a missing size here prevents wrong orders and returns later.', sel: '.line.big' },
      { title: 'Order summary with savings', what: 'The summary shows the MRP value, discount, coupon, shipping and total, plus a green line saying how much she is saving.', why: 'Seeing the saving in rupees at the final step reinforces that she is getting a good deal.', sel: '.sumcard' },
      { title: 'Coupon and delivery check', what: 'Inside the summary she can open a coupon box and check her delivery date by pincode without leaving the bag.', why: 'Answering these two questions here stops her leaving the page to hunt for a code.', sel: '.cpn' },
      { title: 'Payment reassurance', what: 'Small labels under the checkout button list UPI, cards, cash on delivery and 7-day exchange.', why: 'Showing familiar payment choices at the moment of paying reduces last-second doubt.', sel: '.paynote' },
      { title: 'Sticky checkout bar', what: 'On phones a bar with the total and Checkout stays at the bottom of the screen while she reviews her bag.', why: 'The next step is always one thumb-tap away.', sel: '.cartbar' },
      { title: 'More to love', what: 'Below the bag, a row suggests pieces from other categories to complete the look.', why: 'Suggestions after the decision to buy add to the basket without distracting her.', sel: '.sec .grid' }
    ]
  }
};
