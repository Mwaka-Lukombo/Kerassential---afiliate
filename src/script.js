const swiper = new Swiper('.swiper', {
  // Optional parameters
  direction: 'horizontal',
  loop: true,
  autoplay:{
   delay:3000
  },


  pagination: {
    el: '.swiper-pagination',
  },


  scrollbar: {
    el: '.swiper-scrollbar',
  },
});