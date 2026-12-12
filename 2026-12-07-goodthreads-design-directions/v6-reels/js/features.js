/* "What's special" notes for design 06, Reels & Chat. Read by ../shared/tour.js */
window.GT_FEATURES = {
  number: '06',
  name: 'Reels & Chat',
  concept: 'Your shop works like the apps your customers already scroll every day: stories on top, full-screen reels you can shop from, and a WhatsApp chat always one tap away.',
  pages: {
    index: [
      { title: 'Stories row', what: 'A row of round story circles at the top, just like Instagram. The first one, "Our reels", plays your own videos one after another, then come New in, Bestsellers, Festive, Bridal and more. Circles you have seen turn grey.', why: 'Customers already know this pattern, so there is nothing to learn, and a story invites a quick tap rather than a decision to browse.', sel: '.stories' },
      { title: 'Hero that plays your reel', what: 'The big top card swipes between featured reels. One slide plays your Golden Bloom video in motion (only while it is on screen) with the dress tagged underneath: tap for the product, Add, or WhatsApp.', why: 'Seeing fabric move and drape answers the "how will it look on me?" doubt that photos cannot, and the tag turns watching into buying.', sel: '.herocard' },
      { title: 'Your six reels, first', what: 'Tap any card in "Trending reels" and a full-screen, swipe-up feed opens. Your six real videos come first, then photo reels that slowly move. Only the reel on screen plays, and a sound button is there if you want it.', why: 'Short vertical video is the format shoppers spend most of their time in, so your own models in your own pieces become the first thing they see.', sel: '.reelcard' },
      { title: 'Shop this look tag', what: 'Every reel with a product has a small tag at the bottom: photo, name, price, an Add button and a WhatsApp button. The "Get ready with us" reel is not tied to one piece, so it points to the whole shop instead.', why: 'Shortening the path from "I love this" to "it is in my bag" to one tap is the biggest lever in social shopping.', sel: '.sec .hscroll' },
      { title: 'Chat card on the page', what: 'A WhatsApp-style conversation shows how a stylist helps: tell us the occasion and size, and we send three picks. The quick-reply buttons open a real WhatsApp message to your number.', why: 'Many boutique customers want a person to reassure them before paying; a visible chat makes asking feel easy and low-pressure.', sel: '.chatcard' },
      { title: 'Bridal video call', what: 'A bridal panel with a "Book a video call" button that opens WhatsApp with a ready message.', why: 'Bridal buyers need personal attention before spending a lot; a video fitting from home removes the barrier of travelling.', sel: '.bridal' },
      { title: 'App tab bar', what: 'A bottom bar like a phone app: Home, Shop, a big Reels button in the middle, Saved and Bag. On a computer the app sits in a phone-width column with extra links on either side.', why: 'Familiar navigation means customers find everything without thinking.', sel: '.tabbar' },
    ],
    shop: [
      { title: 'Category chips', what: 'A row of round chips under the header: Anarkali, Suit, Kurti, Co-ord and more. Swipe sideways and tap to filter at once, no page reload.', why: 'Quick, thumb-friendly filtering keeps shoppers moving instead of leaving when they cannot find their style.', sel: '#cc' },
      { title: 'Filter and sort sheet', what: 'The Filter button slides up a sheet from the bottom, with occasion, sort order and a clear button, like a phone app rather than a website form.', why: 'It narrows a big catalogue down to a handful, and fewer choices mean faster decisions.', sel: '#fb' },
      { title: 'Live product count', what: 'A small line tells you how many designs match what you picked, and updates as you filter.', why: 'It gives instant feedback so shoppers feel in control.', sel: '#cnt' },
      { title: 'Two-up product grid', what: 'Products sit two to a row with the price, discount and a heart to save. Tap Add on a card to pick a size without leaving the page.', why: 'Seeing many pieces at once and adding in two taps keeps the basket growing.', sel: '.grid' },
      { title: 'Heart to save', what: 'Tap the heart on any card to keep it for later. Saved pieces are in the Saved tab at the bottom.', why: 'Saving removes pressure to decide now, and gives you a shortlist customers return to.', sel: '.grid [data-wish]' },
      { title: 'App tab bar', what: 'A bottom bar like a phone app: Home, Shop, a big Reels button in the middle, Saved and Bag. On a computer the app sits in a phone-width column with extra links on either side.', why: 'Familiar navigation means customers find everything without thinking.', sel: '.tabbar' }
    ],
    product: [
      { title: 'Swipe photos, then watch', what: 'Swipe through the photos; where your boutique has a reel of this piece, it sits as the last slide, marked "See it move", and plays only when you reach it. Tap any photo to zoom.', why: 'Photos plus motion show fit and fall, and that cuts the doubt that stops people buying online.', sel: '.gal' },
      { title: 'Fit meter', what: 'A slim bar with a plain sentence tells how many buyers found this piece true to size.', why: 'Most returns in ethnic wear are size problems; a confident size pick reduces them.', sel: '.fitbar' },
      { title: 'Find my size', what: 'Tap "Find my size", enter a few measurements, and the page picks a size for you (and says if it is sold out). The size is remembered for next time.', why: 'Removes the biggest worry in buying clothes without trying them on.', sel: '#ffs' },
      { title: 'Honest low stock', what: 'Sizes that are sold out are crossed out and you can ask to be told when they return. When only a few are left, a short line says exactly how many. It appears after you pick a size.', why: 'Real scarcity builds trust and gentle urgency without any pressure tricks.', sel: '#szs' },
      { title: 'Delivery by pincode', what: 'Type a pincode and the page tells you the estimated delivery date for this piece.', why: 'Knowing when it arrives, especially before a function, removes a common reason to leave.', sel: '#pin' },
      { title: 'Trust row', what: 'Four small reminders: 7-day exchange, cash on delivery, secure UPI and cards, and shipping across India.', why: 'Placed next to the buy button, these answer the last worries just when people hesitate.', sel: '.trustrow' },
      { title: 'Sticky buy bar', what: 'A bar at the bottom stays on screen with Save, WhatsApp and Add to bag with the price. After adding, it shows how many are in your bag.', why: 'The buy button is always within reach, so customers never have to scroll back up.', sel: '.buybar' }
    ],
    cart: [
      { title: 'Free shipping bar', what: 'A bar at the top shows how close you are to free shipping and updates as you change the bag. It shows once the bag has something in it.', why: 'A clear goal nudges customers to add one more piece.', sel: '.ship' },
      { title: 'Bag lines', what: 'Each piece shows its photo, size and a quantity control, with options to save it for later or remove it.', why: 'Customers can tidy up their bag without losing a piece they still love.', sel: '.line' },
      { title: 'Coupon and price summary', what: 'The summary shows the full price, your discount, any coupon and the total in plain lines. It appears with items in the bag.', why: 'Seeing savings spelled out makes the price feel fair.', sel: '.sum' },
      { title: 'Delivery check', what: 'Enter a pincode in the bag to see the delivery estimate for what you are buying.', why: 'Settles the "will it arrive in time?" doubt before checkout.', sel: '#cpin' },
      { title: 'Sticky checkout bar', what: 'The total and a checkout button stay fixed at the bottom of the screen. On the live store this continues to secure checkout.', why: 'The next step is always one thumb-tap away.', sel: '.cartbar' }
    ]
  },
  global: [
    { title: 'Bag sheet', what: 'Tap the bag icon at the top and your bag slides up as a sheet over the page, so you never lose your place.', why: 'Keeping customers on the page they were browsing means fewer drop-offs.', sel: '[data-bag]' },
    { title: 'Always a chat away', what: 'Every page has a WhatsApp link that opens a chat with a message already written: the green button on home and shop, and "Ask about this piece" on a product.', why: 'A person to ask is the best answer to hesitation, and a ready message makes asking take one tap.' }
  ]
};
