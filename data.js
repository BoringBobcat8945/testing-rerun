// Edit this file to add your own team, routes, and battle solves.
// Keep the structure below. You can add as many Pokémon, regions, stops, and solves as you need.
window.GUIDE_DATA = {
  eyebrow: "PokéMMO • Personal gym rerun",
  title: "My Gym Rerun Guide",
  subtitle: "A quick-reference guide for my team, routes, and battle solves.",
  requirements: [
    "Add your run requirements here",
    "Example: Complete required regions",
    "Example: Bring your prepared team"
  ],
  team: [
    // Example Pokémon card — duplicate this object for each team member.
    // Use sprite URLs from the Gen 5 Black/White sprite set, for example:
    // { name:"Heatran", sprite:"https://play.pokemonshowdown.com/sprites/bw/heatran.png", role:"Lead / Support", ability:"Ability", nature:"Nature",
    //   ivs:"31 SpA / 31 Spe", evs:"252 SpA / 252 Spe", moves:["Move 1","Move 2","Move 3","Move 4"], item:"Held item" }
  ],
  regions: [
    {
      name: "Region 1",
      stops: [
        // Example gym stop:
        // {
        //   city: "City / Gym",
        //   leader: "Gym Leader",
        //   lead: ["Pokémon 1", "Pokémon 2"],
        //   solves: [
        //     { text: "Turn 1: Move 1 + Move 2." },
        //     { condition: "If opponent leads with Example Pokémon", text: "Use the alternate solve.", switch: "Pokémon 3" }
        //   ],
        //   note: "Optional reminder or healing note."
        // },
        // Insert your gym stops here.
        // Heal checkpoint:
        // { type:"heal", label:"HEAL" }
      ]
    }
  ]
};