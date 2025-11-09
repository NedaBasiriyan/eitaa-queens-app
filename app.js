
// اسکلت اولیه برنامه - نسخه آزمایشی
document.addEventListener('DOMContentLoaded', function(){
  const loginBtn = document.getElementById('loginBtn');
  const inviteInput = document.getElementById('inviteInput');

  // مقدار لینک دعوت (نمونه)
  inviteInput.value = 'https://eitaa.com/joinchat/hamserr';

  loginBtn.addEventListener('click', function(){
    // نسخه آزمایشی: باز کردن لینک کانال برای عضویت
    window.open('https://eitaa.com/joinchat/hamserr','_blank');

    alert('لطفاً در کانال @hamserr عضو شوید. بعد از عضویت صفحه را رفرش کنید.');
  });

  // در صورتی که SDK ایتا در دسترس باشد می‌توان بررسی عضویت را انجام داد.
  if(window.Eitaa && window.Eitaa.WebApp){
    console.log('Eitaa WebApp SDK detected');
    // TODO: Call SDK methods to check membership (on production/server)
  }
});
