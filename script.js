// Verificăm când se trimite formularul
document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Oprește reîncărcarea paginii
    
    const nume = document.getElementById('nume').value;
    
    alert('Salut ' + nume + '! Programarea ta la spălătoria din Tulcea a fost înregistrată.');
    
    // Aici poți adăuga trimiterea datelor către un server în viitor
});

console.log("Site-ul Delta Shine Tulcea a fost încărcat cu succes!");
