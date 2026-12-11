// ********************************
// Admin
// ********************************

// External dependencies
const express = require('express');
const router = express.Router();


// Routes

router.post('/index', function (req, res) {

    res.redirect('login');

});

router.post('/one-time-passcode', function (req, res) {

    req.session.data = {}

    res.redirect('home');

});

router.post('/update-profile', function (req, res) {

    var adminTitle = req.session.data['adminTitle'];
    var adminFirstName = req.session.data['adminFirstName'];
    var adminLastName = req.session.data['adminLastName'];
    var adminRole = req.session.data['adminRole'];



if (adminTitle && adminFirstName && adminLastName && (adminRole === "System administrator" || adminRole === "Study administrator")) {
    
    if (adminRole == "Study administrator") {
        
        res.redirect('logged-out');

    } else {

        res.redirect('home-profile-updated');

    }

} else {

    res.redirect('update-profile');

}

});

router.post('/create-admin-accounts', function (req, res) {

    var createAdminTitle = req.session.data['createAdminTitle'];
    var createAdminFirstName = req.session.data['createAdminFirstName'];
    var createAdminLastName = req.session.data['createAdminLastName'];
    var createAdminEmail = req.session.data['createAdminEmail'];
    var createAdminRole = req.session.data['createAdminRole'];

if (
  createAdminTitle &&
  createAdminTitle !== 'Select title' &&
  createAdminFirstName &&
  createAdminLastName &&
  createAdminEmail &&
  createAdminRole &&
  createAdminRole !== 'Select role'
) {
    
    res.redirect('manage-accounts-updated');

} else {

    res.redirect('create-admin-accounts');

}

});

router.post('/edit-researcher-account-update-profile', function (req, res) {

    var researcherTitle = req.session.data['researcherTitle'];
    var researcherFirstName = req.session.data['researcherFirstName'];
    var researcherLastName = req.session.data['researcherLastName'];

    if (researcherTitle && researcherFirstName && researcherLastName) {
        res.redirect('edit-researcher-account-updated');
    } else {
        res.redirect('edit-researcher-account-update-profile');
    }

});

router.post('/edit-study-admin-account-update-profile', function (req, res) {

    var studyAdminTitle = req.session.data['studyAdminTitle'];
    var studyAdminFirstName = req.session.data['studyAdminFirstName'];
    var studyAdminLastName = req.session.data['studyAdminLastName'];
    var studyAdminRole = req.session.data['studyAdminRole'];

if (studyAdminTitle && studyAdminFirstName && studyAdminLastName && studyAdminRole) {
    
    res.redirect('edit-study-admin-account-updated');

} else {

    res.redirect('edit-study-admin-account-update-profile');

}

});

router.post('/edit-system-admin-account-update-profile', function (req, res) {

    var systemAdminTitle = req.session.data['systemAdminTitle'];
    var systemAdminFirstName = req.session.data['systemAdminFirstName'];
    var systemAdminLastName = req.session.data['systemAdminLastName'];
    var systemAdminRole = req.session.data['systemAdminRole'];

if (systemAdminTitle && systemAdminFirstName && systemAdminLastName && systemAdminRole) {
    
    res.redirect('edit-system-admin-account-updated');

} else {

    res.redirect('edit-system-admin-account-update-profile');

}

});

router.post('/update-study-name', function (req, res) {

    res.redirect('review-pre-screener');

});

router.post('/update-study-id', function (req, res) {

    res.redirect('review-pre-screener');

});

router.post('/select-administrator', function (req, res) {

    res.redirect('review-pre-screener');

});

router.post('/update-pre-screener-pending-status', function (req, res) {

    res.redirect('review-pre-screener');

});

router.post('/update-pre-screener-approved-status', function (req, res) {

    res.redirect('view-pre-screeners');

});

router.post('/view-report-update-status', function (req, res) {

    var updateContactedStatus = req.session.data['updateContactedStatus'];

    console.log(updateContactedStatus);

    if (updateContactedStatus) {

        res.redirect('view-report-updated');

    } else {

        res.redirect('view-report-update-status');

    }

});

// Study Onboarding

router.post('/select-so-administrator', function (req, res) {

    res.redirect('review-study-step-two');

});

router.post('/update-study-pending-status', function (req, res) {

    res.redirect('review-study-step-two');

});

router.post('/review-study-rejection-reason', function (req, res) {

    res.redirect('study-rejected');

});

// Study search listing check
router.post('/study-search-listing-check', function (req, res) {
    let studyListed = req.session.data['studyListed'];

    if (studyListed === "yes") {
        res.redirect('check-study-ready-to-recruit');
    } 
    else if (studyListed === "no" || studyListed === "under discussion") {
        res.redirect('study-search-listing-email-sent');
    }       
    else {
        // Do nothing / show error message as nothing is selected.
    }
});


// Has the researcher confirmed they have amended their ethics approval submission?
router.post('/has-researcher-confirmed-ethics', function (req, res) {
    let researcherConfirmedEthics = req.session.data['researcherConfirmedEthics'];

    if (researcherConfirmedEthics === "yes") {
        res.redirect('check-study-ready-to-recruit');
    } 
    else if (researcherConfirmedEthics === "no") {
        res.redirect('have-you-contacted-researcher');
    }       
    else {
        // Do nothing / show error message as nothing is selected.
    }
});

// Have you contacted the researcher to offer offline guidance?
router.post('/have-you-contacted-researcher', function (req, res) {
    let haveYouContactedResearcher = req.session.data['haveYouContactedResearcher'];

    if (haveYouContactedResearcher === "yes") {
        res.redirect('check-study-ready-to-recruit');
    } 
    else if (haveYouContactedResearcher === "no") {
        res.redirect('you-must-contact-researcher');
    }       
    else {
        // Do nothing / show error message as nothing is selected.
    }
});

// End Routes

module.exports = router;