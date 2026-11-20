var NameDom = document.getElementsByTagName('img')
for (i = 0; i < NameDom.length; i++) {
    NameDom[i].outerHTML = '<div class="l-body" align="center">' + NameDom[i].outerHTML + '</div>';
}