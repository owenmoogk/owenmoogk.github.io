![](main.png)

# Overview
For a controls course, I built a ball balancing stewart platform, which had an active control system to balance the ball towards the center of the platform.

This was implemented using a traditional PID controller, in two axis. The position (and motion) of the ball is sensed with an overhead mounted camera, and put into a computer running the control loop.

A angle of the platform is calculated from this, and then sent to the controller of the platform. This performs inverse kinematics calculations to determine the angles of each of the servo motors, and is then commanded to them.

For quick setup, we also built a small UI tool, to allow sending commands to arbitrary positions on the platform. This can be done sequentially to get the ball to move in a path.

## See it in Action!
<video src='demo.mp4'></video>
