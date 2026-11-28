![](main.png)

# Overview

For the [NASA Space Apps Hackathon](https://www.spaceappschallenge.org/), myself and [Janik](https://janik.codes) built this Astroid Impact Simulator. It's a dashboard that lets you quickly determine the impacts of an astroid strike, and determine which mitigation strategies would be appropriate.

It uses napkin math sourced from NASA equations to determine "fallout" zones, including crater size, and thermal blast, and overpressure zones, and for each of the zones can calculate probability of death (or likely percentage of deaths and injuries). This is informed by population density information, via an external API.

In the hackathon, we came in [First Place](https://owenmoogk.com/owenmoogk/certifications/nasa-space-apps-winner.pdf)!

## Deflection Strategies

This tool allows simulation of deflection strategies, including methods which change the diameter, density, impact location, and velocity/angle of the meteor. This can be used to determine if necessary action can be taken, and what the delta in impact will be.

For example, if an astroid cannot be fully deflected, but can only be moved by two degrees of longitude or latitude, different directions can be simulated to propose which has the fewest casualties (ie. by direction away from a city-center, or reducing the mass of the astroid).

![](settings.png)

A goal of this project was to inform simply with a visual tool, as opposed to complex and hard-to-understand software. This is not meant to be an all-encompassing tool, but rather a simple reference with rough accuracy.
