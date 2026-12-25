/* Heritage Handloom: "What's special" notes for the boutique owner */
window.GT_FEATURES = {
  number: '05',
  name: 'Heritage Handloom',
  concept: 'A craft-first shop: khadi-paper texture, block-print borders and fabric stories make every piece feel handmade and trustworthy.',
  pages: {
    index: [
      { title: 'Arched hero, slow reveal', what: 'The first piece sits in an arched, paper-framed window and slowly zooms out to show the whole outfit, then a little hang-tag appears naming the fabric.', why: 'A calm reveal makes people look at the garment itself and signals care before they have read a word.', sel: '.hero .frame' },
      { title: 'See the drape reels', what: 'Your own vertical videos play silently in block-print bordered frames as they scroll into view, each with a "Shop this look" link. On a phone they swipe sideways.', why: 'Seeing cloth move answers the biggest online doubt, "how will it fall on me?", and real models in real pieces build trust.', sel: '#drape' },
      { title: 'Shop by fabric', what: 'A row of swatch cards (cotton, chanderi, muslin and so on) each with a short feel-and-season line. Tapping one opens only those pieces.', why: 'Many buyers choose by how a fabric feels in the heat; starting there shortens the path to the right piece.', sel: '#fabrics' },
      { title: 'Three hands touch every piece', what: 'A blue craft band tells the story of weaving, block printing and hand-stitching with real fabric photographs.', why: 'Craft stories justify the price and set a boutique apart from faceless marketplaces.', sel: '.craft .steps' },
      { title: 'Promises up front', what: 'A strip of four promises right under the hero: pan-India shipping, easy exchange, cash on delivery and free alterations.', why: 'Removing fears about returns and payment early is one of the most reliable ways to lift first-time orders.', sel: '.trust' },
      { title: 'Sizes S to 5XL', what: 'A bold promise that every design comes in every size, with a WhatsApp link to help someone between sizes.', why: 'Showing plus sizes as equals, not a separate shelf, makes more women feel the shop is meant for them.', sel: '.plus-in' },
      { title: 'Bridal fitting booking', what: 'A dark bridal section with a button that opens WhatsApp to book a fitting or video consultation.', why: 'High-value bridal buyers want a person, not a form; a one-tap chat moves them to your boutique.', sel: '.bridal' }
    ],
    shop: [
      { title: 'Block-print page header', what: 'Every page opens with a printed border and a clear title, so the shop feels like one crafted whole.', why: 'Consistent, distinctive styling helps people remember the brand.', sel: '.phead' },
      { title: 'Category chips', what: 'A swipeable row of category buttons (Suit Sets, Anarkali, Plus Size, Bridal and more).', why: 'One tap to the right shelf keeps shoppers from giving up in a long list.', sel: '#catChips' },
      { title: 'Occasion, fabric and sort', what: 'Dropdowns to filter by occasion and fabric, and to sort by price, newest or top rated.', why: 'Shoppers often start with "what is this for?"; filters by occasion match how people actually think.', sel: '.tools' },
      { title: 'Filter by my size', what: 'Choosing a size hides pieces that are sold out in it. Your size is remembered and marked as "In my size".', why: 'Most returns in ethnic wear are size problems; only showing what fits saves her time and disappointment.', sel: '#fSize' },
      { title: 'Cards with live signals', what: 'Each card shows the fabric work, price with discount, rating and a heart to save the piece.', why: 'Price, social proof and a save button on the card let people decide without opening every page.', sel: '#grid .card' },
      { title: 'Fabric shelf at the bottom', what: 'The fabric swatch row repeats at the end of the page.', why: 'Shoppers who have not found it yet get a fresh way to browse instead of leaving.', sel: '#fabrics' }
    ],
    product: [
      { title: 'Swipe gallery with zoom', what: 'Photos swipe sideways with thumbnails below, and tapping a photo opens a large zoom.', why: 'People cannot touch the cloth, so close-up detail is what builds the confidence to buy.', sel: '.gal-track' },
      { title: 'See the drape video', what: 'When this piece has one of your reels, it appears as the last tile in the gallery in a block-print frame, plays on its own when swiped to and pauses when it leaves view. Pieces without a reel show photos only.', why: 'Motion shows fall and fit better than any photo, which lowers hesitation and returns.', sel: '.gal-vid' },
      { title: 'Size picker with honest stock', what: 'Size buttons show sold-out sizes crossed out and warn "Only 2 left" when stock is low. Tapping a sold-out size offers a back-in-stock message.', why: 'True scarcity prompts action without feeling pushy, and a notify option keeps the sale alive.', sel: '#sizeBlk' },
      { title: 'Find my size', what: 'A small helper where she enters measurements or her usual size and brand, and gets a suggested size that is remembered.', why: 'A confident size choice is the biggest single way to reduce returns.', sel: '#findBtn' },
      { title: 'Free alterations note', what: 'A line under the buttons saying seams carry extra cloth and alterations are free at your boutique.', why: 'It lowers the risk of choosing wrong, especially for people between sizes.', sel: '.alt-note' },
      { title: 'Delivery date by pincode', what: 'She types a pincode and sees an estimated delivery date. It is remembered for next time.', why: 'Knowing when it arrives, before paying, removes a common reason to abandon.', sel: '.deliv' },
      { title: 'Trust row and fabric story', what: 'Four small promises, then a craft tag explaining the fabric, how it feels and what comes in the set.', why: 'Reassurance plus story turns a price into value.', sel: '.trust-row' }
    ],
    cart: [
      { title: 'Thread-and-needle shipping bar', what: 'A needle stitches along a thread as the bag total grows towards free shipping, with a message saying how much more to add.', why: 'A visible goal nudges shoppers to add one more piece rather than pay for shipping.', sel: '.thread-bar' },
      { title: 'Parcel that ties itself', what: 'A little parcel in the corner gets its ribbon bow once she reaches free shipping.', why: 'A small moment of delight rewards the order and makes the shop memorable.', sel: '#parcelBox' },
      { title: 'Size change in the bag', what: 'Each line has a size menu and quantity buttons, plus Save for later and Remove, with a warning if stock is low.', why: 'Fixing a size here prevents a wrong order and keeps her from leaving to go back.', sel: '.line-item select' },
      { title: 'Coupon and delivery check', what: 'A folded "Have a coupon code?" link, so it does not distract those without one, and a pincode box for the delivery estimate.', why: 'Hiding the coupon field avoids sending buyers off to hunt for codes.', sel: '.cart-tools' },
      { title: 'Clear summary and savings', what: 'MRP, discount, shipping and total in plain lines, with a line saying how much she saved.', why: 'No surprises at the end builds trust and reinforces the deal.', sel: '.summary' },
      { title: 'Payment and trust marks', what: 'UPI, cards, net banking and COD badges with exchange and alteration promises.', why: 'Seeing familiar payment methods and easy returns reduces last-second doubt.', sel: '.pay' },
      { title: 'Sticky checkout bar', what: 'On a phone, the total and Checkout button stay fixed at the bottom while she scrolls.', why: 'The next step is always one thumb-tap away.', sel: '.cart-sticky' }
    ]
  },
  global: [
    { title: 'Mini-bag drawer', what: 'The bag icon slides out a drawer showing what she has picked, so she never leaves the page she is on.', why: 'Keeping her in the shop while confirming the add makes browsing more pieces natural.', sel: '#bagBtn' },
    { title: 'WhatsApp button', what: 'A green chat button is always in the corner and opens a message to your number.', why: 'Most Indian shoppers prefer to ask a person; fast answers turn questions into orders.', sel: '.wa' },
    { title: 'Promise ribbon and thread', what: 'A top ribbon states free shipping, exchange and COD. A thin stitched line in the header fills as she scrolls.', why: 'Key promises stay in sight on every page.', sel: '.announce' }
  ]
};
