# contact Specification

## Purpose

Ways to reach the owner: the contact form, contact details and the map.

## Requirements

### Requirement: Contact form
The contact page SHALL have a form that asks for a name, email, subject and message, and sends them through a form service.

#### Scenario: Required field empty
- **WHEN** a visitor sends the form with a required field empty
- **THEN** the browser asks for it and nothing is sent

#### Scenario: Sent
- **WHEN** the message is accepted
- **THEN** the thank-you page is where the visitor is sent

### Requirement: Contact details
The contact page SHALL show the owner's location, contact details, work availability and a map.

#### Scenario: Changing them
- **WHEN** any of these would change
- **THEN** the owner approves it first
