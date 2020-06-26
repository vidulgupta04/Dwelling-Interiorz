 function toggleMenu(control){
                var toggleMenu1 = document.getElementById("toggleMenu1");
                if(toggleMenu1.classList.contains('d-none')){
                    toggleMenu1.classList.remove('d-none')
                }else{
                    toggleMenu1.classList.add('d-none')
                }
                var toggleMenu2 = document.getElementById("toggleMenu2");
                if(toggleMenu2.classList.contains('d-none')){
                    toggleMenu2.classList.remove('d-none')
                }else{
                    toggleMenu2.classList.add('d-none')
                }
                var toggleMenu7 = document.getElementById("toggleMenu7");
                if(toggleMenu7.classList.contains('d-none')){
                  toggleMenu7.classList.remove('d-none')
                }else{
                  toggleMenu7.classList.add('d-none')
                }
                var toggleMenu8 = document.getElementById("toggleMenu8");
                if(toggleMenu8.classList.contains('d-none')){
                    toggleMenu8.classList.remove('d-none')
                }else{
                    toggleMenu8.classList.add('d-none')
                }
            }
            function toggleDown(element){
              if(element=='dropdownMenu1'){
                if($("#dropdownMenu1").css("display")=="none" || $("#dropdownMenu1").css("display")==""){
                    $("#dropdownMenu1").slideDown(300);  
                    $("#dropdownMenu2").slideUp(300);
                    $("#dropdownMenu3").slideUp(300);   
                }
                else{
                    $("#dropdownMenu1").slideUp(300);  
                }
              }else{
                if($("#dropdownMenu2").css("display")=="none" || $("#dropdownMenu2").css("display")==""){
                    $("#dropdownMenu2").slideDown(300);  
                    $("#dropdownMenu1").slideUp(300);
                    $("#dropdownMenu3").slideUp(300);   
                }
                else{
                    $("#dropdownMenu2").slideUp(300);  
              }
              }
            }
            function toggleDownFoot(){
                if($("#dropdownMenu3").css("display")=="none" || $("#dropdownMenu3").css("display")==""){
                    $("#dropdownMenu3").slideDown(300);  
                    $("#dropdownMenu1").slideUp(300);  
                    $("#dropdownMenu2").slideUp(300);  
                }
                else{
                    $("#dropdownMenu3").slideUp(300);  
                }
            }
            function closeBlackFrame(){
                document.getElementById("blackFrame").style.display="none";
                $(".black-frame-container-show").addClass("black-frame-container-hidden");
                $(".black-frame-container-show").removeClass("black-frame-container-show");
                
            }
            function showBlackFrame(){
                document.getElementById("blackFrame").style.display="block";
                $(".black-frame-container-hidden").addClass("black-frame-container-show");
                $(".black-frame-container-hidden").removeClass("black-frame-container-hidden");
            }
            var i = 0;
            function stepByStep(){
                var steps = ["call","deal","cart","warning","login"];
                var que = ".";
                    if(i>5){
                        i=0;
                        $(que+steps[0]).css("color","gray");
                        $(que+steps[0]).removeClass("step");
                        $(que+steps[1]).css("color","gray");
                        $(que+steps[1]).removeClass("step");
                        $(que+steps[2]).css("color","gray");
                        $(que+steps[2]).removeClass("step");
                        $(que+steps[3]).css("color","gray");
                        $(que+steps[3]).removeClass("step");
                        $(que+steps[4]).css("color","gray");
                        $(que+steps[4]).removeClass("step");
                    }else{
                        $(que+steps[i]).css("color","gold");
                        $(que+steps[i]).addClass("step");
                        i++;
                    }
                setTimeout(function(){
                    stepByStep()
                },2000);
            }
            function openDiv(element){
               if($("#"+element+" .example").css("display")=="none"){
                    $("#"+element+" .example").slideDown(300);
                    $("#"+element+" .example").css("display","inline-flex");
               }else{
                $("#"+element+" .example").slideUp(300);
               }
            }
            $("#toggleLink1,#toggleLink2").click(function() {
                var sectionTo = $(this).attr('href');
                $('html, body').animate({
                    scrollTop: $(sectionTo).offset().top
                }, 2000);
            });
            $(window).scroll(function(){
                $("#dropdownMenu3").slideUp(300);  
                $("#dropdownMenu1").slideUp(300);  
                $("#dropdownMenu2").slideUp(300); 
                /* var mainNav = document.getElementById("mainNav");
                var secondDiv = document.getElementById("aboutUs");
                if(mainNav.offsetTop + mainNav.offsetHeight > document.getElementById("aboutUs").offsetTop){
                    document.getElementById("toggleMenu1").classList.add('d-none');
                    document.getElementById("toggleMenu2").classList.add('d-none');
                    document.getElementById("toggleMenu7").classList.add('d-none');
                    document.getElementById("toggleMenu8").classList.add('d-none');
                } */
            })
            stepByStep();
            $("#mobile").intlTelInput({
              allowDropdown:true,
              autoHideDialCode:true,
              initialCountry:"IN",
              preferredCountries: ["in","us","gb"],
              separateDialCode:false
            });
            $("#aboutUs").focus(function(){
                debugger;
            })
            $(document).mouseup(function(e) 
                {
                    var container = $(".nav-link");

                    // if the target of the click isn't the container nor a descendant of the container
                    if (!container.is(e.target) && container.has(e.target).length === 0) 
                    {
                        $("#dropdownMenu3").slideUp(300);  
                        $("#dropdownMenu1").slideUp(300);  
                        $("#dropdownMenu2").slideUp(300);  
                    }
                });
                function informAdmin(){
                    $.ajax({
                       type:'GET',
                       url : 'https://api.ipdata.co?api-key=ac43798a4e73551affd13a889a1ed1257436cf75ffe70541fcc203b6',
                       success:function(data,xhr){
                          var IP_DETAILS = "IP: "+data.ip + "--- Domain: " +data.asn.domain + "---Carrier: " + data.carrier.name;
                          var Location_DETAILS = "City: "+data.city+"---County: "+data.country_name+"---Continent: "+data.continent_name;
                          var POSTAL_DETAILS = "Postal: "+data.postal+"---Region: "+data.region+"---Region Code: "+data.region_code;
                          var Currency_DETAILS = "Currency Name: "+data.currency.name+"---Code: "+data.currency.code;
                          var TIME_DETAILS = "Time Zone Name:"+data.time_zone.name+"---Time Zone: "+data.time_zone.abbr+"---Offset:"+data.time_zone.offset;
                          var templateParams = {
                             name:"Dwellers",
                             ip: IP_DETAILS,
                             location: Location_DETAILS,
                             postal: POSTAL_DETAILS,
                             currency:Currency_DETAILS,
                             timeZone:TIME_DETAILS
                          };
                          emailjs.send('gmail', 'template_s3vr7jqD', templateParams)
                          .then(function(response) {
                             console.log('SUCCESS!', response.status, response.text);
                          }, function(error) {
                             console.log('FAILED...', error);
                          });
                       },
                       error:function(xhr){
                          debugger;
                       }
                    })
                 }
                    (function(){
                       emailjs.init("user_pKmIC71nUl8hcRxSwAN8m");
                    })();
                
var img1= new Image();
img1.src="images/head1.png";
var img2= new Image();
img2.src="images/head2.png";
var img3= new Image();
img3.src="images/head3.png";
var img4= new Image();
img4.src="images/head4.png";
var img5= new Image();
img5.src="images/head5.png";
var img6= new Image();
img6.src="images/head6.png";
var img7= new Image();
img7.src="images/head7.png";

var headImageNo=1;
function changeHead(){
    if(headImageNo==8){
        headImageNo=1;
    }
    $("#banner").fadeOut("slow", function () {
        $(this).attr("src", "images/head" + headImageNo + ".png");
        $(this).fadeIn("slow");
        headImageNo++;
    });
    setTimeout(function(){
        changeHead()
    },5000);
}
$( document ).ready(function() {
    changeHead();
});