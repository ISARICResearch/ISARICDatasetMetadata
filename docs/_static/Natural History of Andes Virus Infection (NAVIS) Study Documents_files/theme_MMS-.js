jQuery(document).ready(function($) {

$(".tiletype-covid-resource-tile").click(function() {
  window.location = $(this).find("a").attr("href"); 
  return false;
});
	
});