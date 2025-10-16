

############FEATURE################


################RUN PROJECT################

npm install 
npm run dev


################DESCRIPTION##################
This is a very small React app.
It shows a button with a programming language name.
When you click the button, the language changes to the next one.
After the last language, it goes back to the first one.

Themecontext.tsx: lets you share the languages list between components without passing props.
ToggleButton.tsx: 
         Gets the list of languages from Context.
         Shows one language on the button.
         Every time you click, it changes to the next language.
App.tsx: Makes a list of languages: React, Java, HTML.
         Shares this list with ToogleButton
