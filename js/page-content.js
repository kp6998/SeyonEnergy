(function () {
    "use strict";

    function escapeHtml(value) {
        return String(value).replace(/[&<>"']/g, function (character) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            }[character];
        });
    }

    function socialLinks(links, classes) {
        return links.map(function (link) {
            return '<a class="' + classes + '" href="' + escapeHtml(link.href) +
                '" aria-label="' + escapeHtml(link.label) + '"><i class="fab fa-' +
                escapeHtml(link.icon) + '"></i></a>';
        }).join("");
    }

    function renderNavigation(data) {
        var left = data.navigation.slice(0, 3);
        var right = data.navigation.slice(3);

        function links(items, activeFirst) {
            return items.map(function (item, index) {
                return '<a href="' + escapeHtml(item.href) + '" class="nav-item nav-link' +
                    (activeFirst && index === 0 ? ' active' : '') + '">' +
                    escapeHtml(item.label) + '</a>';
            }).join("");
        }

        return '<nav class="navbar fixed-top shadow-sm navbar-expand-lg bg-dark navbar-dark py-1 py-lg-0 px-lg-5">' +
            '<a href="index.html" class="navbar-brand d-block d-lg-none"><h1 class="display-4 text-white text-uppercase m-0">' +
            escapeHtml(data.brand) + '</h1></a>' +
            '<button type="button" class="navbar-toggler" data-toggle="collapse" data-target="#navbarCollapse">' +
            '<span class="navbar-toggler-icon"></span></button>' +
            '<div class="collapse navbar-collapse justify-content-between" id="navbarCollapse">' +
            '<div class="navbar-nav ml-auto py-0">' + links(left, true) + '</div>' +
            '<a href="index.html" class="navbar-brand bg-primary px-4 mx-3 d-none d-lg-block"><h1 class="display-4 text-white text-uppercase m-0">' +
            escapeHtml(data.brand) + '</h1></a>' +
            '<div class="navbar-nav mr-auto py-0">' + links(right, false) + '</div></div></nav>';
    }

    function renderHero(data) {
        var slides = data.hero.slides.map(function (slide, index) {
            return '<div class="carousel-item position-relative' + (index === 0 ? ' active' : '') +
                '" style="height: 100vh; min-height: 400px;"><img class="position-absolute w-100 h-100" src="' +
                escapeHtml(slide.image) + '" alt="" style="object-fit: cover;"><div class="carousel-caption d-flex flex-column align-items-center justify-content-center">' +
                '<div class="p-3" style="max-width: 900px;"><h4 class="text-white text-uppercase mb-4" style="letter-spacing: 3px;">' +
                escapeHtml(slide.eyebrow) + '</h4><h3 class="display-2 font-secondary text-white mb-4">' +
                escapeHtml(slide.title) + '</h3><a class="btn btn-light font-weight-bold py-3 px-5 mt-2 btn-scroll" href="#contact">' +
                escapeHtml(data.hero.button) + '</a></div></div></div>';
        }).join("");

        return '<div class="container-fluid p-0 mb-5 pb-5" id="home"><div id="header-carousel" class="carousel slide carousel-fade" data-ride="carousel">' +
            '<div class="carousel-inner">' + slides + '</div>' +
            '<a class="carousel-control-prev justify-content-start" href="#header-carousel" data-slide="prev"><div class="btn btn-primary px-0" style="width: 68px; height: 68px;"><span class="carousel-control-prev-icon mt-3"></span></div></a>' +
            '<a class="carousel-control-next justify-content-end" href="#header-carousel" data-slide="next"><div class="btn btn-primary px-0" style="width: 68px; height: 68px;"><span class="carousel-control-next-icon mt-3"></span></div></a>' +
            '</div></div>';
    }

    function renderAbout(data) {
        return '<div class="container-fluid py-5" id="about"><div class="container py-5"><div class="row align-items-center">' +
            '<div class="col-lg-5"><img class="img-fluid mb-4 mb-lg-0" src="' + escapeHtml(data.about.image) + '" alt=""></div>' +
            '<div class="col-lg-7"><h6 class="text-uppercase text-primary mb-3" style="letter-spacing: 3px;">' +
            escapeHtml(data.about.eyebrow) + '</h6><h1 class="display-4 mb-3"><span class="text-primary">' +
            escapeHtml(data.about.highlight) + '</span> ' + escapeHtml(data.about.heading) + '</h1><p>' +
            escapeHtml(data.about.description) + '</p><a class="btn btn-primary font-weight-bold py-3 px-5 mt-2" type="button" data-toggle="modal" data-target="#exampleModalLong">' +
            escapeHtml(data.about.button) + '</a></div></div></div></div>';
    }

    function renderServices(data) {
        var items = data.services.items.map(function (item) {
            return '<div class="col-lg-4 mb-3"><div class="product-item mb-2"><div class="product-img">' +
                '<img class="img-fluid" src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(item.title) + '">' +
                '<a type="button" class="btn btn-primary" aria-label="' + escapeHtml(item.title) + '"><i class="fa fa-2x fa-plus text-white"></i></a>' +
                '</div><div class="bg-secondary text-center p-4"><h3 class="m-0">' + escapeHtml(item.title) +
                '</h3></div></div></div>';
        }).join("");

        return '<div class="container-fluid py-5" id="service"><div class="container py-5">' +
            '<div class="section-title position-relative text-center"><h6 class="text-uppercase text-primary mb-3" style="letter-spacing: 3px;">' +
            escapeHtml(data.services.eyebrow) + '</h6><h1 class="font-secondary display-4">' +
            escapeHtml(data.services.heading) + '</h1></div><div class="row">' + items + '</div></div></div>';
    }

    function renderTeam(data) {
        var members = data.team.members.map(function (member, index) {
            var details = '<div class="col-sm-6 p-0 text-center"><div class="h-100 d-flex flex-column justify-content-center bg-secondary p-4">' +
                '<h5 class="mb-2">' + escapeHtml(member.name) + '</h5><p class="text-muted font-italic mb-2">' +
                escapeHtml(member.role) + '</p><p>' + escapeHtml(data.team.description) +
                '</p><div class="position-relative mb-2">' +
                socialLinks(data.team.socialLinks, "btn btn-outline-primary btn-square mr-1") +
                '</div></div></div>';
            var image = '<div class="col-sm-6 p-0" style="min-height: 300px;"><img class="position-absolute w-100 h-100" src="' +
                escapeHtml(member.image) + '" alt="' + escapeHtml(member.name) + '" style="object-fit: cover;"></div>';
            var content = index % 2 === 0 ? details + image : image + details;
            var rowAlignment = index % 2 === 0 ? "justify-content-lg-start" : "justify-content-lg-end";
            var spacing = index < data.team.members.length - 1 ? " mb-4 pb-2 mb-sm-0 pb-sm-0" : "";

            return '<div class="row ' + rowAlignment + ' m-0' + spacing + '"><div class="col-lg-6 p-0"><div class="row m-0">' +
                content + '</div></div></div>';
        }).join("");

        return '<div class="container-fluid py-5" id="team"><div class="container py-5">' +
            '<div class="section-title position-relative text-center"><h6 class="text-uppercase text-primary mb-3" style="letter-spacing: 3px;">' +
            escapeHtml(data.team.eyebrow) + '</h6><h1 class="font-secondary display-4">' +
            escapeHtml(data.team.heading) + '</h1></div>' + members + '</div></div>';
    }

    function renderFaqs(data) {
        var groups = data.faqs.groups.map(function (group, index) {
            var items = group.items.map(function (item, itemIndex) {
                var iconSpacing = index === 0 ? " float-md-right mr-2 mr-md-0 ml-md-2" : " mr-2";
                var bottomClass = itemIndex === group.items.length - 1 ? "mb-0" : "mb-3";
                return '<h5 class="' + bottomClass + '"><i class="fa fa-check text-success' + iconSpacing + '"></i>' +
                    escapeHtml(item) + '</h5>';
            }).join("");
            var columnClass = index === 0 ? "col-md-6 border-right border-primary" : "col-md-6";
            var alignment = index === 0
                ? "text-center text-md-right mr-md-3 mb-4 mb-md-0"
                : "text-center text-md-left ml-md-3";
            return '<div class="' + columnClass + '"><div class="' + alignment + '"><h3 class="mb-4">' +
                escapeHtml(group.heading) + '</h3>' +
                items + '</div></div>';
        }).join("");

        return '<div class="container-fluid py-5" id="faqs"><div class="container py-5">' +
            '<div class="section-title position-relative text-center"><h6 class="text-uppercase text-primary mb-3" style="letter-spacing: 3px;">' +
            escapeHtml(data.faqs.eyebrow) + '</h6><h1 class="display-4">' + escapeHtml(data.faqs.heading) +
            '</h1></div><div class="row">' + groups +
            '<div class="col-md-12 text-center pt-3"><a class="btn btn-primary font-weight-bold py-3 px-5 mt-4 btn-scroll" href="#contact">' +
            escapeHtml(data.faqs.button) + '</a></div></div></div></div>';
    }

    function renderContact(data) {
        var fields = data.contact.fields.map(function (field) {
            var placeholder = escapeHtml(field.placeholder);
            if (field.type === "textarea") {
                return '<div class="control-group mb-3"><textarea class="form-control bg-secondary border-0 py-2 px-3" rows="6" id="' +
                    escapeHtml(field.id) + '" placeholder="' + placeholder + '"></textarea></div>';
            }
            var fieldClass = field.id === "subject"
                ? "control-group mb-3"
                : "col-sm-6 control-group mb-3";
            return '<div class="' + fieldClass + '"><input type="' + escapeHtml(field.type) +
                '" class="form-control bg-secondary border-0 py-4 px-3" id="' + escapeHtml(field.id) +
                '" placeholder="' + placeholder + '"></div>';
        });
        var contactFields = '<div class="form-row">' + fields.slice(0, 2).join("") + '</div>' +
            fields.slice(2).join("");

        return '<div class="container-fluid py-5" id="contact"><div class="container py-5">' +
            '<div class="section-title position-relative text-center"><h6 class="text-uppercase text-primary mb-3" style="letter-spacing: 3px;">' +
            escapeHtml(data.contact.eyebrow) + '</h6><h1 class="font-secondary display-4">' +
            escapeHtml(data.contact.heading) + '</h1></div><div class="row justify-content-center"><div class="col-lg-8">' +
            '<h4 class="text-center mb-4">' + escapeHtml(data.contact.noticeBeforeLink) + ' <a href="' +
            escapeHtml(data.contact.noticeLink) + '">' + escapeHtml(data.contact.noticeLinkText) +
            '</a> ' + escapeHtml(data.contact.noticeAfterLink) + '</h4><form><div>' + contactFields +
            '</div><div class="text-center"><button class="btn btn-primary font-weight-bold py-3 px-5" type="submit">' +
            escapeHtml(data.contact.submit) + '</button></div></form></div></div></div></div>';
    }

    function renderFooter(data) {
        var office = data.footer.office.map(function (item, index) {
            var valueClass = index < data.footer.office.length - 1 ? "mb-4 m-md-0" : "m-0";
            return '<div class="col-md-4"><div class="text-md-center"><h5 class="text-primary text-uppercase mb-2" style="letter-spacing: 5px;">' +
                escapeHtml(item.heading) + '</h5><p class="' + valueClass + '">' + escapeHtml(item.value) +
                '</p></div></div>';
        }).join("");
        var products = data.footer.products.map(function (product, index) {
            var spacing = index < data.footer.products.length - 1 ? " mb-2" : "";
            return '<a class="text-white btn-scroll' + spacing + '" href="#service"><i class="fa fa-angle-right mr-2"></i>' +
                escapeHtml(product) + '</a>';
        }).join("");

        return '<div class="container-fluid bg-dark text-white py-5 px-sm-3 px-lg-5" style="margin-top: 90px;"><div class="row pt-5">' +
            '<div class="col-12 mb-4 px-4"><div class="row mb-5 p-4" style="background: rgba(256, 256, 256, .05);">' +
            office + '</div></div><div class="col-lg-7 col-md-12"><div class="row"><div class="col-md-6 mb-5"><p>' +
            escapeHtml(data.footer.description) + '</p><div class="d-flex justify-content-start mt-4">' +
            socialLinks(data.footer.socialLinks, "btn btn-lg btn-outline-light btn-lg-square mr-2") +
            '</div></div><div class="col-md-6 mb-5"><h5 class="text-primary text-uppercase mb-4" style="letter-spacing: 5px;">' +
            escapeHtml(data.footer.productsHeading) + '</h5><div class="d-flex flex-column justify-content-start">' +
            products + '</div></div></div></div><div class="col-lg-5 col-md-12 mb-5"><h5 class="text-primary text-uppercase mb-4" style="letter-spacing: 5px;">' +
            escapeHtml(data.footer.newsletter.heading) + '</h5><p>' + escapeHtml(data.footer.newsletter.description) +
            '</p><div class="w-100"><div class="input-group"><input type="text" class="form-control border-light" style="padding: 30px;" placeholder="' +
            escapeHtml(data.footer.newsletter.placeholder) + '"><div class="input-group-append"><button class="btn btn-primary px-4">' +
            escapeHtml(data.footer.newsletter.button) + '</button></div></div></div></div></div></div>' +
            '<div class="container-fluid bg-dark text-white text-center border-top py-4 px-sm-3 px-md-5" style="border-color: rgba(256, 256, 256, .05) !important;">' +
            '<p class="m-0 text-white">&copy; <a href="#">' + escapeHtml(data.footer.copyright) +
            '</a>. All Rights Reserved. <!--/*** The author’s attribution link below must remain intact on your website. ***/-->' +
            '<!--/*** If you wish to remove this credit link, please purchase the Pro Version from https://htmlcodex.com . ***/--> ' +
            escapeHtml(data.footer.creditText) + ' <a href="' + escapeHtml(data.footer.creditLink) + '">' +
            escapeHtml(data.footer.creditName) + '</a></p></div>';
    }

    function render(data) {
        document.title = data.meta.title;
        document.querySelector('meta[name="keywords"]').content = data.meta.keywords;
        document.querySelector('meta[name="description"]').content = data.meta.description;
        document.getElementById("page-content").innerHTML =
            renderNavigation(data) +
            renderHero(data) +
            renderAbout(data) +
            renderServices(data) +
            renderTeam(data) +
            renderFaqs(data) +
            renderContact(data) +
            renderFooter(data) +
            '<i class="fa fa-2x fa-angle-down text-white scroll-to-bottom"></i>' +
            '<a href="#" class="btn btn-lg btn-outline-primary btn-lg-square back-to-top"><i class="fa fa-angle-double-up"></i></a>';
        if (window.jQuery && document.body.hasAttribute("data-spy")) {
            window.jQuery("body").scrollspy("refresh");
        }
    }

    fetch("page-data.json")
        .then(function (response) {
            if (!response.ok) {
                throw new Error("Unable to load page-data.json (" + response.status + ").");
            }
            return response.json();
        })
        .then(render)
        .catch(function (error) {
            console.error("Page content initialization failed:", error);
            document.getElementById("page-error").hidden = false;
        });
})();
