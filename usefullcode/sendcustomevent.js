Insider.track('events', [{
    event_name: 'lead_submitted',
    event_params: {
        campaign_id: variationId,
        source: window.location.href,
    }
}]);
