# CCTV / privacy reel (WiFi template): full face, pauses trimmed, minimal cinematic zoom cuts. ~88 s.
HOOKS={'h1':[0.45,6.2]}
BODY=[[6.62,12.22],[12.47,14.51],[14.92,23.53],[23.81,27.72],[28.09,32.95],[32.95,35.31],[35.68,37.8],[37.97,45.27],[45.6,46.83],[47.06,50.01],
      [50.23,52.7],[52.7,61.19],[61.38,65.88],[66.06,69.05],[69.38,76.31],[76.5,83.95],[84.32,86.96],[87.41,88.89],[89.7,95.18]]
ALL=[HOOKS['h1']]+BODY
ZOOM=[(0.45,1.0),(6.62,1.22),(12.47,1.0),(23.81,1.12),(28.09,1.0),(35.68,1.15),(37.97,1.0),(45.6,1.12),(47.06,1.0),(50.23,1.0),
      (61.38,1.12),(66.06,1.0),(69.38,1.12),(76.5,1.0),(84.32,1.12),(87.41,1.0),(89.7,1.0)]
MOT=['s']*len(ALL)
# slow cinematic push-ins on a few key beats (hook, "bigger risk", "game over", CTA)
for i,(a,b) in enumerate(ALL):
    if a in (0.45,47.06,66.06,89.7): MOT[i]='in'
SPLIT=[a in (14.92,23.81,28.09,32.95,35.68,52.7) for a,b in ALL]   # other creators' clips: clip top half, face bottom half
FACE_Y=470
