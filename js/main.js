$(document).ready(function(){
  $('#all-submenu').hide(); // 페이지 로딩 시 #all-submenu를 숨김

  $('nav > ul > li').on('mouseenter', function(){
    $('#all-submenu').stop().slideDown(300);
  });

  $('#all-submenu').on('mouseleave', function(){
    $(this).stop().slideUp(300);
  });

  // 사이드바 메뉴 토글
  $('.sidebar-toggle').click(function(e) {
    e.preventDefault();
    const parent = $(this).closest('.sidebar-item');
    if (parent.hasClass('active')) {
      parent.removeClass('active');
    } else {
      // 하나만 펼쳐지게 하려면 아래 주석 제거
      // $('.sidebar-item').removeClass('active');
      parent.addClass('active');
    }
  });

  $('#hamburger-menu').click(function() {
    $('#sidebar-menu').addClass('active');
    $('#hamburger-menu').hide();
  });
  $('#sidebar-close').click(function() {
    $('#sidebar-menu').removeClass('active');
    $('#hamburger-menu').show();
  });
  $('.sidebar-login, .sidebar-signup').click(function() {
    $('#sidebar-menu').removeClass('active');
    $('#hamburger-menu').show();
  });
  // 필요시 사이드바 바깥 클릭 시 닫기
  $(document).mouseup(function(e) {
    var sidebar = $("#sidebar-menu");
    if (!sidebar.is(e.target) && sidebar.has(e.target).length === 0 && sidebar.hasClass('active')) {
      sidebar.removeClass('active');
      $('#hamburger-menu').show();
    }
  });
});