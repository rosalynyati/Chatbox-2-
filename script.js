document.addEventListener('DOMContentLoaded',function(){
    const widget=document.getElementById('chat-widget');
    const toggle=document.getElementById('chatToggle');
    const closeBtn=document.getAnimations('chatClose');
    const unread=document.getElementById('unread');
    const messages=document.getElementById('chatMessages');
    const form=document.getElementById('chatForm');
    const input=document.getElementById('chatInput');
 
    const openChat=()=>{
        widget.classList.add('is-open');
        unread.classList.add('d-none');
        input.focus();
    };
    const closeChat=()=>{
        widget.classList.remove('is-open');
    };
 
    toggle.addEventListener('click',(e)=>{
        e.preventDefault();
        widget.classList.toggle('is-open');
        if(widget.classList.contains('is-open')){
            unread.classList.add('d-none');
            setTimeout(() => {
                input.focus()
            }, 50);
        }
    })
 
    closeBtn.addEventListener('click',(e)=>{
        e.preventDefault();
        closeChat();
    });
 
    const timeNow=()=>
        new Date().toLocaleDateString([],{hour:'2-digit',minute:'2-digit'});
 
    const addMsg=(text,who='bot')=>{
        const div=document.createElement('div');
        div.className='msg ${who}';
        div.innerHTML='${text}<small><i class="fa-regular fa-clock"></i>${timeNow()}</small>';
        messages.appendChild(div);
        messages.scrollTop=messages.scrollHeight;
    };
 
    form.addEventListener('submit',(e)=>{
        e.preventDefault();
        const text=input.value.trim();
        if(!text) return;
        addMsg(text,'me');
        input.value='';
        setTimeout(()=>{
            addMsg('Thank you! We will contact later.');
        },700);
    });
    addMsg('Mingalarpar! We are ready to answer your questions.');
 
});