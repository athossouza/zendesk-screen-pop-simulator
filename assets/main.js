var client = ZAFClient.init();

document.addEventListener('DOMContentLoaded', function () {
  client.on('app.registered', function (appData) {
    init();
  });
});

var currentUser = null;

function init() {
  client.get('currentUser').then(function (data) {
    currentUser = data.currentUser;
    var infoDiv = document.getElementById('current-agent-info');
    if (currentUser) {
      infoDiv.innerText = 'You: ' + currentUser.name + ' (ID: ' + currentUser.id + ')';
    }
  });

  document.getElementById('btn-new-ticket').addEventListener('click', simulateNewTicket);
  document.getElementById('btn-existing-ticket').addEventListener('click', simulateExistingTicket);
}

function getTargetAgentId() {
  var inputId = document.getElementById('agent-id').value.trim();
  if (inputId) {
    return inputId;
  }
  return currentUser ? currentUser.id : null;
}

function simulateNewTicket() {
  var agentId = getTargetAgentId();
  var requesterName = document.getElementById('new-requester').value.trim() || 'Unknown Caller';

  if (!agentId) {
    showStatus('Error: Agent ID not found.', true);
    return;
  }

  var payload = {
    "display_to_agent": parseInt(agentId),
    "ticket": {
      "via_id": 45, // Voice
      "subject": "Incoming Call from " + requesterName,
      "comment": { "body": "This is a simulated incoming call." },
      "requester": { "name": requesterName }
    }
  };

  sendRequest(payload);
}

function simulateExistingTicket() {
  var agentId = getTargetAgentId();
  var ticketId = document.getElementById('ticket-id').value.trim();

  if (!agentId) {
    showStatus('Error: Agent ID not found.', true);
    return;
  }
  if (!ticketId) {
    showStatus('Error: Please enter a Ticket ID.', true);
    return;
  }

  // Different endpoint for existing tickets
  var url = '/api/v2/channels/voice/agents/' + parseInt(agentId) + '/tickets/' + parseInt(ticketId) + '/display.json';

  var settings = {
    url: url,
    type: 'POST',
    contentType: 'application/json',
    data: JSON.stringify({}) // Empty body for display endpoint
  };

  client.request(settings).then(
    function (response) {
      showStatus('Success! Screen pop triggered for existing ticket.');
      console.log('Screen pop success:', response);
    },
    function (error) {
      showStatus('Error: ' + error.status + ' ' + error.statusText, true);
      console.error('Screen pop error:', error);
    }
  );
}

function sendRequest(payload) {
  // logic for new ticket remains here, but we need to decouple if we want to reuse sendRequest nicely.
  // actually, let's just inline the request in simulateExistingTicket to be safe and leave sendRequest for new tickets.
  var settings = {
    url: '/api/v2/channels/voice/tickets.json',
    type: 'POST',
    contentType: 'application/json',
    data: JSON.stringify(payload)
  };

  client.request(settings).then(
    function (response) {
      showStatus('Success! Screen pop triggered.');
      console.log('Screen pop success:', response);
    },
    function (error) {
      showStatus('Error: ' + error.status + ' ' + error.statusText, true);
      console.error('Screen pop error:', error);
    }
  );
}

function showStatus(msg, isError) {
  var el = document.getElementById('status-message');
  el.innerText = msg;
  el.className = 'u-mt-sm u-fs-sm ' + (isError ? 'u-fg-red' : 'u-fg-green');

  // Clear after 5 seconds
  setTimeout(function () {
    el.innerText = '';
    el.className = 'u-mt-sm u-fs-sm';
  }, 5000);
}
