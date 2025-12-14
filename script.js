// Basic interactions using jQuery
$(function(){
  // Nav toggle for small screens
  $('.nav-toggle').on('click', function(){
    var expanded = $(this).attr('aria-expanded') === 'true';
    $(this).attr('aria-expanded', !expanded);
    $('.nav-list').toggle();
  });

  // Contact form demo
  $('#contactForm').on('submit', function(e){
    e.preventDefault();
    alert('This is a demo contact form. In a real site, form submission would be handled by a server.');
    $(this).trigger('reset');
  });
  // Copy contact (phone + email) for resume and biodata
  function getContactFromContext($ctx){
    var phone = $ctx.find('a[href^="tel:"]').first().text().trim() || '';
    var email = $ctx.find('a[href^="mailto:"]').first().text().trim() || '';
    return (phone? ('Phone: '+phone+'\n') : '') + (email? ('Email: '+email) : '');
  }

  function copyTextToClipboard(text){
    if(!text) { alert('No contact information found to copy.'); return; }
    navigator.clipboard?.writeText(text).then(function(){
      alert('Contact copied to clipboard');
    }).catch(function(){
      prompt('Copy this contact:', text);
    });
  }

  $('#copyEmail, #copyContactResume').on('click', function(){
    var txt = getContactFromContext($('#resumeMain'));
    copyTextToClipboard(txt);
  });
  $('#copyEmail2, #copyContactBiodata').on('click', function(){
    var txt = getContactFromContext($('#biodataMain'));
    copyTextToClipboard(txt);
  });

  // Download captured element as PDF using html2canvas + jsPDF
  async function captureAndDownload($el, filename){
    if(!$el || $el.length===0){ alert('Nothing to capture'); return; }
    try{
      var canvas = await html2canvas($el[0], {scale:2, useCORS:true, backgroundColor: null});
      var imgData = canvas.toDataURL('image/png');
      const { jsPDF } = window.jspdf;
      var pdf = new jsPDF('p','mm','a4');
      var pdfWidth = pdf.internal.pageSize.getWidth();
      var pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      // if content height is larger than page, scale to fit one page (simple) or split (not implemented)
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(filename || 'document.pdf');
    }catch(err){
      console.error(err);
      alert('Could not generate PDF. See console for details.');
    }
  }

  // Hook download buttons
  $('#downloadResume').on('click', function(e){ e.preventDefault(); captureAndDownload( $('#resumeMain'), 'resume.pdf'); });
  $('#downloadBiodata').on('click', function(e){ e.preventDefault(); captureAndDownload( $('#biodataMain'), 'biodata.pdf'); });
  $('#printBtn, #printBiodata').on('click', function(){ window.print(); });
});
