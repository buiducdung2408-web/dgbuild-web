(function(){var w=document.getElementById('gpMat'),bs=document.querySelectorAll('.gp-pick button');if(!w)return;
bs.forEach(function(b){b.addEventListener('click',function(){var s=b.getAttribute('data-show');if(s==='all')w.removeAttribute('data-show');else w.setAttribute('data-show',s);bs.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')})})})})();
