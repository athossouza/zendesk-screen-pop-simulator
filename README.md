# Zendesk Screen Pop Simulator

## Como testar a abertura automática de tickets em uma integração CTI no Zendesk

Este app para o Zendesk Support usa a API do Talk Partner Edition para simular eventos de telefonia. Você pode testar a abertura de um novo ticket com dados do solicitante ou a exibição de um ticket existente para um agente específico. Para executar o teste, você precisa de uma conta Zendesk Support com o Talk Partner Edition habilitado.

[Conheça a consultoria Zendesk](https://consultor.cx/o-que-e-consultoria-zendesk)

![Zendesk Screen Pop Simulator](assets/AppScreenshot.png)

A comprehensive developer tool for simulating **CTI Screen Pops** in **Zendesk Support**. This application leverages the **Zendesk Talk Partner Edition API** to allow developers and administrators to test screen pop workflows without requiring a live telephony system.

## 🚀 Key Features

*   **New Ticket Simulation**: Trigger incoming call screen pops to create new tickets with pre-filled requester data.
*   **Existing Ticket Screen Pop**: Simulate "display" events to open existing ticket tabs for specific agents.
*   **Agent Targeting**: flexible payload construction to target the current user or specific Agent IDs.
*   **Zendesk Garden UI**: Built with native Zendesk Garden components for a seamless user experience.

## 🛠 Tech Stack

*   **Zendesk App Framework (ZAF) v2**
*   **Zendesk Garden CSS** (Bedrock, Buttons, Forms, Utilities)
*   **Vanilla JavaScript** (No heavy build steps required)

## 📦 Installation

### Prerequisites
*   A Zendesk Support account (Team plan or higher).
*   **Talk Partner Edition** enabled (required for the `/channels/voice` API endpoints).

### Local Development
1.  Clone this repository.
2.  Install the Zendesk CLI (`zcli`).
3.  Run the local server:
    ```bash
    zcli apps:server
    ```
4.  Open Zendesk and append `?zat=true` to your URL.

### Production Deployment
1.  Package the app:
    ```bash
    zcli apps:package
    ```
2.  Upload the generated `.zip` file via **Admin Center > Apps and integrations > Private apps**.

## 📖 Usage Guide

1.  **Open the App**: Locate the "Screen Pop Simulator" icon in the Top Bar.
2.  **Select Target**: Leave "Target Agent ID" blank to test on yourself, or enter another agent's ID.
3.  **Trigger Event**:
    *   **New Call**: Click "Open New Ticket" to simulate an incoming call creating a new ticket.
    *   **Transfer/Nav**: Enter a Ticket ID and click "Open Existing Ticket" to simulate navigating to an existing context.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

