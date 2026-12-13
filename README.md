
> [!WARNING]  
> This project is mainly for my personal enjoyment.
> It is a work in progress and may contain bugs or incomplete features.
> Contributions in the form of issues are welcome but please refrain from submitting pull requests at this time.
> 
> Please check out the [activitypub extensions documentation](https://github.com/HerrLevin/rtb-activitypub-extension) for details on the federation format and how to implement it in your own project.
> 
> Thanks! :)

## About Reisetagebuch

Reisetagebuch is a travel diary application built with Laravel and [docker](https://hub.docker.com/r/herrlevin/reisetagebuch).
It allows users to document their travels, share experiences, and connect with fellow travelers.
The application is designed to be self-hosted, providing users with full control over their data and privacy.

It's a crossover between [Träwelling](https://github.com/traewelling/traewelling) and [Swarm](https://swarmapp.com/).

## Installation

Reisetagebuch runs via Docker Compose. See the [installation guide](https://docs.reisetagebu.ch/installation)
for prerequisites, the required `.env` settings and the reverse proxy setup.

## Current Features
- User authentication, profiles and invite-only registration
- Check-ins into [OSM](https://openstreetmap.org)-based locations & [Transitous](https://transitous.com/)/[motis](https://github.com/motis-project/motis) vehicles
- Manual GPX/GeoJSON track upload for transport check-ins
- Map view of your location history and check-ins
- Follows, likes and notifications
- ActivityPub federation, so other Fediverse servers can follow and interact with your posts (see [federation docs](https://docs.reisetagebu.ch/activitypub-extensions))
- Cross-posting to [Träwelling](https://traewelling.de)
- A documented REST API ([OpenAPI](https://docs.reisetagebu.ch/)) powering web, iOS and Android clients

## Planned Features
- Photo uploads
- Full feature ActivityPub integration
- Statistics and analytics
- Swarm import
- Träwelling import
- more... (See [project board](https://github.com/users/HerrLevin/projects/2))

## Mobile App (Capacitor)

The iOS and Android apps wrap a standalone Capacitor build of the SPA. See
[Mobile Apps](https://docs.reisetagebu.ch/dev-setup#mobile-apps-capacitor) in the docs for the build/sync steps
Currently the apps are not available in the App Store or Play Store, but you can build them yourself using the instructions in the docs.

## License

Reisetagebuch is released into the public domain (see [LICENSE](LICENSE)), except for
[app/Services/H3.php](app/Services/H3.php), which is derived from [Uber's H3](https://github.com/uber/h3)
and licensed under the Apache License 2.0 (see [app/Services/H3.LICENSE](app/Services/H3.LICENSE)).

# Documentation

The full documentation can be found at [https://docs.reisetagebu.ch](https://docs.reisetagebu.ch/)

