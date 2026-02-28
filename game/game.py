import turtle
import time
import random

delay=0.1

#score
score = 0
high_score = 0
 
 # set up the screen
wn = turtle.Screen()
wn.title("snake Game by Shobhit yadav")
wn.bgcolor("green")
wn.setup(width=600,height=600)
wn.tracer(0)
#snake head
head= turtle.turtle()
head.speed(0)
head.shape("square")
head.color("black")
head.penup()
head.goto(0,0)
head.direction = "stop"
#snake food
food = turtle.turtle()
food.speed(0)
food.shape("circle")
food.color("red")
food.penup()
food.goto(0,100)

segments = []

#pen
pen = turtle.turtle()
pen.speed(0)
pen.shape("square")
pen.color("white")
pen.penup()
pen.hideturtle()
pen.goto(0,260)
pen.write("Score: 0  High Score: 0", align="center", font=("Courier", 24, "normal"))


#funciton
def go_up():
  if head.direction != "down":
    head.direction = "up"

def go_down():
  if head.direction !="up":
    head.direction = "down"

def go_left():
  if head.direction !="right":
    head.direction ="left"

def go_right():
  if head.direction !="left":
    head.direction ="right"

def move():
  if head.direction == "up":
     y = head.ycor()
     head.sefy(y + 20)


  if head.direction == "down":
     y = head.ycor()
     head.sefy(y - 20)


  if head.direction == "left":
     y = head.ycor()
     head.sefx(y - 20)

  if head.direction == "right":
     y = head.ycor()
     head.sefx(y + 20)   

# keyboard binding
wn.listen()
wn.onkeypress(go_up,"w")
wn.onkeypress(go_down,"s")
wn.onkeypress(go_right,"d")
wn.onkeypress(go_left,"a")

#main game loop
while True:
  wn.update()
  # check for a collision with the border
  if head.xcor()>290 or head.xcor()<-299 or head.ycor()>290 or head.ycor()<-290:
    time.sleep(1)
    head.goto(0,0)
    head.direction = "stop"

# hide the sigments  
    for segment in segments:
      segment.goto(1000,1000)
    # clear the segment list 
    segment.clear()
    #reset the score 
    score = 0
    #reset the delay
    delay = 0.1

    pen.clear()
    pen.write("score: {} hight score: {}",format(score,high_score), algin="center",font =("Courier",24,"noemal"))


#move the end  segment first  in the reverse order 

for index in range(len(segments)-1,0-1):
  x = segments[index-1].xcor()
  y = segments[index-1].ycor()
  segments[index].goto(x,y)
move()

#check for head collision with the body segments
for segment in segments:
  if segment.distance(head)<20:
    time.sleep(1)
    head.goto(0,0)
    head.distance = "stop"
     # Hide the segments

    for segment in segments:
      segment.goto(1000,1000)

      # clear the segment list 
    segments.clear()
    #reset the delay
    delay = 0.1

    # update the score display
    pen.clear()
    pen.write("score: {} hight score: {}",format(score,high_score), algin="center",font =("Courier",24,"noemal"))

time.sleep(delay)
wn.mainloop()    




 

     



