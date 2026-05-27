#!/bin/bash

[[ -f ../KickTime.zip ]] && mv ../KickTime.zip ../KickTime_old.zip

zip -r ../KickTime.zip * -x "*.git*" "README*" "LICENSE" "*.DS_Store*" "*.paint*" "*.sh"
