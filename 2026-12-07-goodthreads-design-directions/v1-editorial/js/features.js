/* "What's special" notes for design 01, Editorial Couture. Read by ../shared/tour.js */
window.GT_FEATURES = {
  number: '01',
  name: 'Editorial Couture',
  concept: 'The shop is laid out like a fashion magazine: a cover, a contents page, features and chapters, so browsing feels like reading an issue and not scrolling a catalogue.',
  pages: {
    index: [
      { title: 'The magazine cover', what: 'The home page opens like the cover of a fashion magazine: a big GoodThreads masthead, an issue number, one hero photo and a "price tag" for the piece on the cover.', why: 'A single confident hero image sells better than a wall of products, and the price tag lets her sell the cover piece in one tap.', sel: '.cover-art' },
      { title: 'Inside this issue', what: 'Short headlines on the cover, such as "S to 5XL, in every design" and "The Bridal Edit", each one a link into the shop.', why: 'It puts her biggest promises (full size range, bridal) in front of every visitor in the first few seconds.', sel: '.cl-m' },
      { title: 'The issue, in motion', what: 'A row of her own short films from the shoot. Each plays silently while it is on screen and pauses when you scroll away. Tap one to pause or play it, and tap the link underneath to shop that exact piece.', why: 'Seeing fabric move on a real model answers "how will it look on me?" better than photos, and it turns a reel she already made into a sale.', sel: '.reel-row' },
      { title: 'Contents page', what: 'The categories are listed like a magazine contents page with numbers and piece counts. On a computer, hovering a line previews a photo.', why: 'A clear numbered list helps people find their category faster than a crowded menu.', sel: '.toc' },
      { title: 'The feature story', what: 'A magazine-style spread with a large photo, a short editorial and a pull-quote, followed by a link to a second piece "also in the story".', why: 'Telling the story of one design builds desire and trust, and it gives her somewhere to promote a hero piece each season.', sel: '.spread' },
      { title: 'Sizes S to 5XL', what: 'A size ladder shows the whole range, from XS to 5XL, with a note that the "Find my size" helper remembers your fit.', why: 'Plus-size shoppers often leave stores that treat them as an afterthought. Saying "every design, every size" removes that doubt.', sel: '.ladder' },
      { title: 'Bridal fitting by appointment', what: 'A dark, calm section for the bridal edit with a button that opens WhatsApp to book a fitting or a video consultation.', why: 'High-value bridal buyers want reassurance and a human, so the booking button leads straight to a conversation.', sel: '.bridal' }
    ],
    shop: [
      { title: 'Shop as chapters', what: 'The shop is headed like a magazine chapter ("Issue No. 07 · Anarkali") with a short line about what the chapter offers. Category chips switch chapters, and a "Saved" chip shows her wishlist.', why: 'A short intro in her own voice helps each category feel curated, not like a database list.', sel: '#cats' },
      { title: '"In my size" filter', what: 'Choose your size and the page only shows pieces that are actually in stock in that size. The choice is remembered on later visits.', why: 'Most returns in ethnic wear are size problems. Showing only what fits stops people falling for a piece that is sold out in their size.', sel: '#f-size' },
      { title: 'Live count of looks', what: 'A line under the filters says how many looks match, for example "12 looks available in L".', why: 'Clear feedback after each filter keeps shoppers moving and tells them when to widen the search.', sel: '#count' },
      { title: 'Numbered cards', what: 'Each piece is numbered like a plate in a magazine, with its category, price, discount and a New or Bestseller badge.', why: 'Badges and visible savings are quiet social proof that guides the first click.', sel: '.card' },
      { title: 'Save with a heart', what: 'The heart on every photo saves a piece to a wishlist, with no sign-in needed.', why: 'Shoppers who save a piece return to buy it, and she can see what people love.', sel: '.card .heart' },
      { title: 'Editor\'s pull-quote', what: 'In longer lists, a short quote from the editor appears between the products, like a pull-quote in a magazine. It shows when there are more than six looks.', why: 'It breaks up a long grid and keeps the brand voice present while people scroll.', sel: '.pull-tile' }
    ],
    product: [
      { title: 'Her own video in the gallery', what: 'When she has a reel for this piece, it sits at the end of the photo gallery and plays silently when you swipe to it. Pieces without a reel show photos only.', why: 'Movement shows drape and flare, which photos cannot, so the shopper feels surer before buying.', sel: '.reel-tile' },
      { title: 'Size picker with honest stock', what: 'Sizes that are sold out are crossed out, and a size with three or fewer left says exactly how many remain. Sold-out sizes offer a "Notify me" WhatsApp link.', why: 'Real scarcity, shown truthfully, nudges people to decide without pressure tactics that damage trust.', sel: '#sizes' },
      { title: 'Find my size', what: 'A short helper turns your bust, waist and hip, or the size you wear in another brand, into a recommendation. It picks the size for you and remembers it on every page.', why: 'A confident size choice means fewer exchanges, and a returning shopper does not have to measure again.', sel: '#find-size' },
      { title: 'Delivery estimate', what: 'Type a pincode to see the expected delivery date. It is remembered for the bag page too.', why: 'Knowing "it arrives before the function" removes one of the biggest worries about ordering online.', sel: '.deliv' },
      { title: 'Trust row', what: 'Four small reminders under the buy button: 7-day exchange, cash on delivery, secure payment and shipping across India.', why: 'Answering the last fears at the moment of buying lifts completed orders.', sel: '.trust-row' },
      { title: 'WhatsApp question link', what: 'A line below the buy button opens WhatsApp with this piece already named in the message.', why: 'Many Indian shoppers prefer to ask a person first. The pre-written message makes that one tap.', sel: '.note-box' },
      { title: 'Sticky buy bar', what: 'On a phone, the price, chosen size and "Add to bag" button stay fixed at the bottom while you read the page.', why: 'The buy button is always one tap away, however far down the shopper has scrolled.', sel: '.sticky-bar' }
    ],
    cart: [
      { title: 'The bag as a receipt', what: 'Your bag is written like a receipt: an itemised list on the left and an order summary on the right with MRP, discount, shipping and total.', why: 'Seeing every rupee, including how much you saved, builds trust before checkout. This page needs at least one item in the bag to show.', sel: '.receipt' },
      { title: 'Free-shipping bar', what: 'A progress bar says how much more to add for free shipping, and changes to a thank-you once it is unlocked.', why: 'A visible goal encourages a second piece and raises the order value.', sel: '.ship-wrap' },
      { title: 'Change size in the bag', what: 'Each item has a size dropdown and quantity buttons, plus "Save for later" and "Remove". A low-stock line appears only when three or fewer are left.', why: 'Fixing a size right here avoids going back to the product page, so fewer people give up.', sel: '.l-item' },
      { title: 'Coupon code', what: 'Tap "Have a coupon code?" to open a box. Valid codes show the saving straight away; wrong ones say why.', why: 'A tucked-away field stops shoppers leaving to hunt for codes, while still rewarding those who have one.', sel: '.coupon-wrap' },
      { title: 'Delivery estimate in the bag', what: 'The pincode box is repeated here and keeps the one you typed on the product page.', why: 'It confirms the delivery date one last time right before payment.', sel: '.cart-deliv' },
      { title: 'Complete the look', what: 'Under the bag, four pieces chosen to suit what you picked, by occasion and popularity.', why: 'Suggestions based on the outfit already chosen raise the order value without feeling pushy.', sel: '.look-h' },
      { title: 'Checkout button and payment options', what: 'A large checkout button with the total on it, then the ways to pay (UPI, cards, net banking, cash on delivery) and a reminder of the exchange policy and free alterations.', why: 'Cash on delivery and UPI are what many customers expect, and showing them early prevents last-minute drop-off.', sel: '#checkout' }
    ]
  },
  global: [
    { title: 'Slide-out bag', what: 'The bag icon at the top right opens a side drawer showing what you have chosen, with a shipping progress bar and a link to the full bag. Adding to the bag opens it too.', why: 'Shoppers see their choice confirmed without losing their place on the page.', sel: '[data-bag]' },
    { title: 'WhatsApp help button', what: 'A green button in the corner opens a WhatsApp chat with her number, ready with a friendly first message.', why: 'It brings the personal service of the boutique to the website, and many sales start with one question.', sel: '.wa' },
    { title: 'Announcement strip', what: 'The strip above the header keeps her three biggest promises in view: free shipping above the threshold, 7-day exchange and cash on delivery.', why: 'Repeating the promises on every page reduces doubt for first-time buyers.', sel: '.ann' },
    { title: 'Remembers your size', what: 'Once you pick a size with the size helper or the filter, it is kept and used on the shop page and product pages. Nothing to see until you choose one.', why: 'Returning shoppers feel recognised, and every page becomes shorter for them.' }
  ]
};
