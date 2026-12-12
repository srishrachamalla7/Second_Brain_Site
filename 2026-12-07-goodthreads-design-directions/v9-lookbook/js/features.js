/* "What's special" notes for design 09, The Lookbook. Read by ../shared/tour.js */
window.GT_FEATURES = {
  number: '09',
  name: 'The Lookbook',
  concept: 'The home page is a magazine you swipe sideways: one full-screen look at a time, with tappable dots that let her customer shop each piece without leaving the photo.',
  pages: {
    index: [
      { title: 'Swipe sideways, look by look', what: 'The top of the home page is a row of full-screen looks. Customers swipe (or use the arrows or keys) from one look to the next, and it clicks neatly into place each time.', why: 'A page that feels like flipping through a magazine keeps people looking for longer than a plain grid, and every look is a small, easy decision.', sel: '#lbTrack' },
      { title: 'Tap the dots to shop', what: 'Small numbered dots sit on the kurta, dupatta and bottom in each photo. Tapping one opens a little card with that piece, its price and an "Add" button.', why: 'Shoppers see the outfit first and the product second, which is how people really buy occasion wear, and it takes one tap to act.', sel: '#look-1 .spot' },
      { title: 'Pick your size in place', what: 'Pressing "Add" opens a small size picker over the look. Her customer chooses a size and the set goes into the bag, and she is still on the same photo. The card appears after you tap a dot.', why: 'Fewer page loads means fewer people drift away between "I like it" and "it is in my bag".' },
      { title: 'Moving looks', what: 'Three of the looks (Haldi Afternoon, Peacock Blue and Gold Leaf) play her own reel, full height, as soon as that look is on screen. "Shop this look" opens the product, and "Tap the pieces" switches back to the photo with its dots. Only the look on screen plays, and with reduced-motion settings it shows a play button instead.', why: 'Seeing the dupatta and the flare move is the closest an online shopper gets to trying it on, and it answers "how does it fall?" before they ask.', sel: '#look-3 .lk-vidbox' },
      { title: 'Shop by occasion', what: 'Below the lookbook, big photo tiles take shoppers to Everyday, Festive, Sangeet, Wedding Guest and Bridal pieces.', why: 'Most customers start from the event they are dressing for, not from a garment type.', sel: '#occ' },
      { title: 'Sizes S to 5XL, said loudly', what: 'A calm section states that every design is made in every size at the same price, with a link to the plus-size shop.', why: 'Plus-size shoppers are used to being offered less. Saying this plainly earns trust and loyalty.', sel: '.plus' },
      { title: 'Bridal fitting by WhatsApp', what: 'A dark bridal section explains free fittings and alterations and has a "Book a fitting" button that opens WhatsApp with the message already written.', why: 'High-value bridal orders need a conversation, and a pre-filled message makes the first step effortless.', sel: '.bridal' }
    ],
    shop: [
      { title: 'Filter by category', what: 'A row of chips at the top switches between kurti sets, anarkalis, sharara sets, plus size and bridal. There is also a heart chip to see saved pieces.', why: 'One tap to narrow a large catalogue keeps people browsing instead of scrolling endlessly.', sel: '#catChips' },
      { title: 'Filter by occasion', what: 'A second row of chips shows pieces for a particular event, such as Festive or Wedding Guest.', why: 'Shoppers buy for an event. Starting from the event matches how they think.', sel: '#occChips' },
      { title: 'In my size', what: 'One button shows only pieces that are in stock in the customer\'s size, and remembers the size for next time.', why: 'Nobody wants to open ten pieces to find their size is sold out. It saves time and avoids disappointment.', sel: '#mySizeBtn' },
      { title: 'Search and sort', what: 'A search box and a sort menu (new, most loved, price low to high or high to low) sit beside the filters.', why: 'Customers who already know what they want can get there in seconds.', sel: '#sort' },
      { title: 'Quick add from the grid', what: 'The "+" on each card opens the size picker straight away, so she can add a piece without opening its page.', why: 'It shortens the path to the bag for people who are already sure.', sel: '.card .qadd' },
      { title: 'Honest tags', what: 'Cards are marked "New", "Most loved" or "Bridal" only where it is true to her catalogue.', why: 'Real social proof guides choice without pressure, and keeps the shop feeling trustworthy.', sel: '.card .tagl' }
    ],
    product: [
      { title: 'Swipe gallery with close-up', what: 'The photos sit in a sideways gallery, with a fabric close-up included. Tap a photo to zoom in.', why: 'Customers cannot touch the fabric online. A close look at the work and the cloth removes a big doubt.', sel: '#gal' },
      { title: 'Her reel in the gallery', what: 'When she has a reel for this piece, it appears as a tile in the gallery and plays when it slides into view. It pauses when it moves away. (Only some pieces have a reel.)', why: 'Her own model, in the real piece, in motion. It is more convincing than any studio shot.', sel: '.vtile' },
      { title: 'Size, chart and finder', what: 'Size buttons show what is sold out, and there is a size chart and a "Find my size" helper that asks a few questions.', why: 'Most returns in ethnic wear are about size. A confident size choice reduces them.', sel: '#sz' },
      { title: 'Delivery date by pincode', what: 'She types a pincode and sees how long delivery will take. Telangana is fastest.', why: 'Knowing when it arrives is a common reason people delay a purchase, particularly before a function.', sel: '#pinF' },
      { title: 'Shop the look in pieces', what: 'The set is broken into its kurta, bottom and dupatta, each shown close up, with one price for all of them.', why: 'It makes clear what is included, so there are no surprises when the parcel arrives.', sel: '.pieces' },
      { title: 'Seen in the lookbook', what: 'A link takes the customer back to the full-screen look this piece appears in.', why: 'It connects the product to the story, and shows how it can be styled.', sel: '.seen' },
      { title: 'Trust row and WhatsApp help', what: 'Icons say 7-day exchange, cash on delivery, secure payments and pan-India shipping. A WhatsApp button lets her ask about the piece with the name already filled in.', why: 'A quick human answer settles doubts and keeps the buyer from leaving to ask elsewhere.', sel: '.trow' }
    ],
    cart: [
      { title: 'Grouped by look', what: 'Pieces added from the lookbook are grouped under the look they came from, with a link back to it. Appears once something is in the bag.', why: 'It reminds the customer why they chose it, which keeps the excitement alive until checkout.', sel: '.group-h' },
      { title: 'Free-delivery bar', what: 'A progress bar shows how much more to spend for free delivery.', why: 'A clear goal nudges shoppers to add one more piece instead of paying for shipping.', sel: '.ship' },
      { title: 'Change size right here', what: 'Each line has a size menu (sold-out sizes are greyed out), quantity buttons, remove and "Save for later".', why: 'Fixing a mistake in the bag, without going back, avoids abandoned orders.', sel: '.line select' },
      { title: 'Coupons and delivery date', what: 'A "Have a coupon?" link opens a list of offers to tap, and a pincode box gives the delivery date.', why: 'Showing the offers removes the urge to leave the page and hunt for a code.', sel: '.coupon summary' },
      { title: 'Clear total and savings', what: 'The summary lists the price, discount, delivery and total including tax, with the amount she saves.', why: 'No hidden costs at the last step is the biggest reason people complete an order.', sel: '.sum' },
      { title: 'Payment options and checkout', what: 'UPI, cards, net banking and cash on delivery are shown, with a guest checkout button. On a phone the button stays at the bottom of the screen.', why: 'Familiar payment logos and no forced sign-up reduce hesitation.', sel: '#checkout' }
    ]
  },
  global: [
    { title: 'Mini bag', what: 'Tapping the bag icon slides a small bag over the page, with the free-delivery bar and a checkout button.', why: 'Customers can check their bag without losing their place.', sel: '#bagBtn' },
    { title: 'WhatsApp button', what: 'A round green button floats on every page and opens a chat with the shop.', why: 'Many customers in her market prefer to ask a person before paying.', sel: '.wa-float' },
    { title: 'Free delivery strip', what: 'A thin strip at the very top states free delivery over the minimum, cash on delivery and 7-day exchange.', why: 'The three biggest worries are answered on every page before they are asked.', sel: '.ann' }
  ]
};
