 function toggleMenu(control){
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
                var dropdownMenu = document.getElementById('dropdownMenu1');
                var dropdownMenu2 = document.getElementById('dropdownMenu2');
                if(dropdownMenu.style.display=="none" || dropdownMenu.style.display==""){
                    dropdownMenu.style.display="block";
                    dropdownMenu2.style.display="none";
                }
                else{
                    dropdownMenu.style.display="none";
                }
              }else{
                var dropdownMenu = document.getElementById('dropdownMenu2');
                var dropdownMenu2 = document.getElementById('dropdownMenu1');
                if(dropdownMenu.style.display=="none" || dropdownMenu.style.display==""){
                    dropdownMenu.style.display="block";
                    dropdownMenu2.style.display="none";
                }
                else{
                    dropdownMenu.style.display="none";
              }
              }
            }
            function toggleDownFoot(){
                var dropdownMenu = document.getElementById("dropdownMenu3");
                if(dropdownMenu.style.display=="none" || dropdownMenu.style.display==""){
                    dropdownMenu.style.display="block";
                }
                else{
                    dropdownMenu.style.display="none";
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
            $("#toggleLink1,#toggleLink2").click(function() {
                var sectionTo = $(this).attr('href');
                $('html, body').animate({
                    scrollTop: $(sectionTo).offset().top
                }, 2000);
            });
            $(window).scroll(function(){
                //document.getElementById("dropdownMenu").style.display="none";
                document.getElementById("dropdownMenu1").style.display="none";
                document.getElementById("dropdownMenu2").style.display="none";
                var mainNav = document.getElementById("mainNav");
                var secondDiv = document.getElementById("aboutUs");
                if(mainNav.offsetTop + mainNav.offsetHeight > document.getElementById("aboutUs").offsetTop){
                    //document.getElementById("toggleMenu1").classList.add('d-none');
                    document.getElementById("toggleMenu2").classList.add('d-none');
                    document.getElementById("toggleMenu7").classList.add('d-none');
                    document.getElementById("toggleMenu8").classList.add('d-none');
                }
            })
            stepByStep();
            $("#mobile").intlTelInput({
              allowDropdown:true,
              autoHideDialCode:true,
              initialCountry:"IN",
              preferredCountries: ["in","us","gb"],
              separateDialCode:false
            });