# anketa

Kopmplexee Frageboben als Workflow

## python prerequsites

```

pip install openpyxl

```

## Installation

First, the repo must be cloned with the following command:

```
git clone git@github.com:dateo/anketa.git
```

We need to install the appropriate NodeJs with `nvm install && nvm use`, for each directory.

Then the `core` packages have to be built.

Go to the path:

```
cd anketa/anketa-core
```

Install the correct Version:

```
nvm install
```

Use the correct Version:

```
nvm use
```

Install dependencies:

```
npm install
```

Build the module for the UI:

```
npm run build
```

All in one:

```
cd anketa/anketa-core && nvm install && nvm use && npm install && npm run build
```

Now that all packages for the UI are available it can be installed, but it is important that before the actual `npm install` the link to the local package takes place with the `postinstall` script, this includes the line: `npx link-module-alias`.

Go in the UI path:

```
cd ../anketa-ui
```

Install the correct Version:

```
nvm install
```

Use the correct Version:

```
nvm use
```

Create the link to the local dependencies:

```
npm run postinstall
```

Install dependencies:

```
npm install
```

All in One:

```
cd ../anketa-ui && nvm install && nvm use && npm run postinstall && npm install
```

Now we are able to launch Anketa with the command `npm start`.
