for q in "young woman portrait unsplash" "young man portrait unsplash" "man portrait black and white" "old man portrait face" "woman smiling portrait unsplash" "pier night" "wooden pier sea" "sunset sea silhouette people" "motor boat harbor" "postcard handwriting" "cafe facade seaside" "children beach 1990s" "notebook paper desk" "rainy window night" "fireworks harbor" "festival lights night crowd" "radio station attic" "old house for sale" "city street night rain" "seaside town street"; do
  timeout 400 python3 tools/commons.py s "$q" 18 && python3 tools/sheet.py "raw/cand/$(python3 -c "import re,sys;print(re.sub(r'\W+','_',sys.argv[1])[:40])" "$q")" >/dev/null
done
echo DONE
