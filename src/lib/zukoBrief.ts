import { photo, video, zukoProgress, zukoSchematic } from './zuko'

const intro = `
# Intro

## Micromouse

How fast can you solve this maze?

<img src="/zuko_documentation/apec%202026%20maze.png" alt="" loading="lazy" />

Turns out, the fastest robots solved this in 6 seconds at the Micromouse competition at APEC on March 27, 2026!

${video('ZMQbHMgK2rw', 'Micromouse')}

## My project

This is Zuko, the PCB for the micromouse that I made over the summer!

<img class="zuko-intro" src="/firemousezuko1.png" alt="" />

[Project files I made over summer](/projects/zuko-project-files/)

The goal for this Fall is to solder the robot so it works electrically!
`

const timeline = `
# Project Timeline this Fall

## Oct 1 (W6.4) · Making a Stencil!

I had to export the [Gerber]{PCB manufacturing files} layers for the solder pads.

With the help of some PIs, I learned to use the Protolaser at the Hive!

<div class="zuko-gallery">
${photo('stencil', 'machine.png', 'The protolaser at the Hive')}
${photo('stencil', 'stencil.png', 'The finished stencil')}
</div>

${video('CDxanloDICQ', 'Making Zuko’s stencil with the protolaser')}

## Oct 2 (W6.5) · Reflow soldering!!

I struggled a lot to hold the stencil down flat on the board to apply the right amount of solder paste. I tried many times, but always seemed to put too much solder paste.

After many attempts, I began the process of tweezering all the tiny 0603 RCs into place.

<div class="zuko-gallery">
${photo('reflow', 'applypaste.png', 'Applying solder paste')}
${photo('reflow', 'tweezering.png', 'Tweezering the tiny components into place')}
${photo('reflow', 'halfway.png', 'Halfway through placing components')}
${photo('reflow', 'oven.png', 'Into the reflow oven!')}
${photo('reflow', 'robot.jpg', 'Zuko coming together')}
</div>

I baked the board in a reflow oven after I was done! The amount of solder paste I applied still ended up being too much, and the solder bridged pins on the motor driver, the gyro, the usb-C connector and the buck converters, so I had to desolder them and remove excess solder paste.

## Oct 9 (W7.5) · Desoldering

I used a hot air gun and some desoldering wick to remove the badly soldered components.

${photo('de:resoldering', 'desoldered.jpg', 'The board after desoldering')}

## Oct 26 (W10.1) · Resoldering!

Solder-paste + hot-air-gun + lots of flux! (Shoutout to KR4IEU for teaching me to hot-air-gun these tricky tiny components and letting me use the really nice flux!)

Upon returning home, I plugged Zuko in for the first time!

${photo('de:resoldering', 'plugged_in.jpg', 'Zuko plugged in for the first time')}

Nothing exploded, and the 5V indicator LED is on! (Plugging in USB-C brings 5V supply into the board.)

## Nov 2 (W11.1) · Testing

In order to test the board I soldered in the JST-PH battery connector, the switch, and the power MOSFET (FQP27P06) and provided the external supply voltage into the battery input.

<div class="zuko-gallery">
${photo('testing', 'voltage supply.png', 'External voltage supply for testing')}
${photo('testing', 'testing.png', 'Testing the board')}
${photo('testing', 'indicator LEDs working.png', 'Indicator LEDs working')}
</div>

My switch doesn’t work. The robot is just ON when the battery is plugged in. I checked switch and soldering orientations, but nothing seemed to be the problem. The circuit appears to be correct… Until a week later Aiden spotted that I grounded the gate of my P-FET 😅

${zukoSchematic}

🎉 My 3.3V rail works! The voltage reading between the 3.3V pads and the GND pads is around 3.23V.

🤔 BUT my 5V rail was at a mysterious 2.4V.

The architecture: I have 2 buck converters on the board, 7.4V -> 5V and 7.4V -> 3.3V separately.

I’m suspecting that the buck converter is soldered in slightly at an angle and upon viewing beneath the microscope, it seems like the GND pin (pin 4) is slightly off the pad.

<div class="zuko-gallery">
${photo('testing', '3.3V works.png', 'The 3.3V rail measures about 3.23V')}
${photo('testing', '5V only 2.4V.png', 'The 5V rail only measures 2.4V')}
</div>

## Nov 5 (W11.4)

The top half of the inductor for the 5V buck converter circuit just fell off the board ):

${zukoProgress.replace(/^### /gm, '## ')}

## Next steps

- CAD and 3d printing the IR mounts and the motor brackets!
- Programming lots of firmware…
`

const skills = `
# ECE Skills I learned

- I used the ProtoLaser to make a stencil for the first time!
- Lots of (advanced!) soldering - reflow soldering, hot air gun, drag soldering, etc.!
- Using equipment - voltage supply, digital multimeter, microscope.

`

const remarks = `
## Final remarks

- I really enjoy hands on building things!
- The hive is awesome not just for its space, but also the community 💛
- Join [Roboracing](https://robojackets.org/)! & you can do the same!
`

export const zukoBriefSections = [
  { id: 'intro', content: intro },
  { id: 'timeline', content: timeline },
  { id: 'skills', content: skills },
  { id: 'remarks', content: remarks },
]
export const zukoBriefContent = zukoBriefSections.map(section => section.content).join('\n\n')
