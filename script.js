
function sendBooking(e){
  e.preventDefault();
  const n=document.getElementById('name').value;
  const em=document.getElementById('email').value;
  const d=document.getElementById('dates').value;
  const c=document.getElementById('car').value;
  const m=document.getElementById('message').value;
  const subject=encodeURIComponent('A Hire booking request - '+c);
  const body=encodeURIComponent('Name: '+n+'\nEmail: '+em+'\nVehicle: '+c+'\nDates: '+d+'\n\nDetails: '+m);
  window.location.href='mailto:mauritius@island.mu?subject='+subject+'&body='+body;
}
