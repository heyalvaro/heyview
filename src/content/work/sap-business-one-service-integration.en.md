---
lang: en
title: Two-way SAP Business One service integration
tag: "IT EQUIPMENT RENTAL   ERP INTEGRATION"
summary: A Colombian company that rents IT equipment to businesses wanted one service desk for every support request, while some of the users handling that work had access only to SAP Business One. We built a two-way n8n integration that keeps cases, tasks and equipment data in sync without manual copying.
cover: /work/sap-business-one-service-integration/cover.svg
client: "Confidential (IT equipment rental company in Colombia)"
industry: IT Services · Equipment Rental
services: Systems Integration, Process Automation
period: May-Dec 2026
team: Automation Architect
tools: n8n, SAP Business One Service Layer, Supabase
year: 2026
order: 7
featured: false
draft: false
context:
  body: >
    The company receives support requests through its portal, email, phone,
    WhatsApp and Microsoft Teams, and its service desk logs all of them in a
    case management system. The operational work happens in SAP Business One,
    where technicians and other users handle service calls, and some of those
    users have no access to the service desk. The company needed to centralize
    every request in the service desk while keeping the traceability and
    control of the work in SAP. That meant creating a service call in SAP for
    each new case and keeping statuses, technicians, tasks and closures aligned
    in both systems until the case was closed.
solution:
  intro: >
    We built and installed an n8n integration in the client's own environment,
    with Supabase storing the link between records, pending work and a full
    log of every step.
  features:
    - title: "Two-way case and task sync"
      body: >
        New and edited cases create or update SAP service calls across four
        case types. The integration checks SAP every minute for changes.
        Either team can create, edit, reassign or close a task, and the other
        system reflects it.
    - title: "Only what changed"
      body: >
        Each record keeps a snapshot of its last synced state, so only actual
        changes travel between systems. This prevents sync loops and keeps one
        system from overwriting newer data in the other.
    - title: "Equipment details filled automatically"
      body: >
        The service desk case is filled in from SAP with the equipment
        reference, its parts, service history and warranty, so agents see the
        same information as the technicians.
    - title: "Retries, recovery and alerts"
      body: >
        Failed SAP updates are retried automatically, a backup check every 15
        minutes picks up cases whose notification never arrived, and a monitor
        emails the team when something fails.
results:
  intro: >
    The integration has been running in the client's production SAP
    environment since December 15, 2026. The service desk and the technicians
    each work in their own system, and neither has to copy case data into the
    other.
stats:
  - { value: "4", label: "Case types synced in both directions" }
  - { value: "281", label: "Successful pre-launch test scenarios" }
gallery:
  - src: /work/sap-business-one-service-integration/architecture.svg
    caption: "Service desk and SAP Business One sync through n8n, with Supabase holding the log and monitoring."
---

## The situation

A Colombian company that rents IT equipment to businesses wanted its service desk to be the central entry point for every support request. Requests arrive through a portal, email, phone, WhatsApp and Microsoft Teams, and the service desk registers each one as a request, incident, problem or change.

The technicians do their work in SAP Business One, and some of the people working there have no access to the service desk. Each case therefore needed a matching service call in SAP, and every later change, from a new technician to a new task or a closure, had to be reflected in both systems. The company needed to keep control of operations in SAP while giving the service desk a current view of every case.

## What we built

We connected the service desk and SAP Business One through n8n, using SAP's Service Layer REST API. Cases move from the service desk to SAP when the service desk sends a notification, and the integration checks SAP every minute for changes in the other direction. It also fills each service desk case with equipment details, parts, history and warranty from SAP.

We stored the relationship between records in the client's own Supabase database. For each case, the integration remembers what it last sent and transfers only the differences, which stops the two directions from echoing updates back to each other. Tasks can be created, edited, reassigned and closed from either side; if both sides edit the same task before it syncs, the service desk version wins.

When SAP rejects a request or is unavailable, the integration retries automatically. After launch we added a backup check that runs every 15 minutes and resends cases whose service desk notification was missed. A separate monitor checks the integration and sends email alerts, and every step is recorded in a log that IT can search by case.

Before launch, the client ran two rounds of user acceptance testing, and the final two days of task testing ended with 281 successful scenarios. We handed over the integration with a user guide, technical documentation and an operations manual.

## The outcome

The integration went live in production SAP on December 15, 2026, after the client approved it. The service desk keeps a single entry point for requests, technicians keep working in SAP, and case and task changes move between the two without manual copying. IT can trace any case through the integration log.
