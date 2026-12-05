export const u = (id, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`

export const images = {
  // heroMain:
  //   'https://i.pinimg.com/736x/20/ad/02/20ad02ed09ca16e7d7f2fdcfb7532ba9.jpg',
  // heroMobile: '/hero-mobile.jpg',
   heroMain: '/images/hero.webp',
  heroMobile: '/images/hero-mobile.webp',
  heroSub: u('1447933601403-0c6688de566e', 600),

  flatWhite: u('1461023058943-07fcbe16d735', 600),
  cortado: u('1509042239860-f550ce710b93', 600),
  honeyOatLatte: u('1497935586351-b67a49e012bf', 600),
  matcha: u('1536256263959-770b48d82b0a', 600),
  coldBrewTonic: u('1517701550927-30cf4ba1dba5', 600),
  spanishLatte: u('1568649929103-28ffbefaca1e', 600),

  baristaPour: u('1559925393-8be0ec4767c8', 1000),
  latteArt: u('1514432324607-a09d9b4aefdd', 900),
  interior: u('1445116572660-236099ec97a0', 1400),
  beans: u('1511920170033-f8396924c348', 700),
  cupCloseup: u('1507133750040-4a8f57021571', 900),
  storefront: u('1554118811-1e0d58224f24', 1400),

  croissant: u('1555507036-ab1f4038808a', 900), // butter croissant
  avocadoToast: u('1541519227354-08fa5d50c44d', 900), // avocado toast
  clubSandwich: u('1528735602780-2552fd46c7af', 900), // club sandwich
  pancakes: u('1528207776546-365bb710ee93', 900), // pancakes with berries
  chocolateCake: u('1578985545062-69928b1d9587', 900), // chocolate cake slice
  muffin: u('1607958996333-41aef7caefaa', 900), // blueberry muffin
}