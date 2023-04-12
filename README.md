# anketa

<br />
<div align="center">
  <a href="https://github.com/noahzmr/react-chat">
    <img src="https://medocino.net/wp-content/uploads/2022/02/exanio-Logo.png" alt="Logo" height="80">
  </a>

  <h3 align="center">anketa</h3>

  <p align="center">
    A Kopmplexee questionnaire as workflow!
    <br />
    <a href="https://github.com/dateo/anketa"><strong>Explore the docs »</strong></a>
    <br />
    <br />
    <a href="https://github.com/dateo/anketa/issues">Report a Issue</a>
  </p>
</div>

<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#introduction">Introduction</a></li>
      <li><a href="#prerequirments">Prerequirments</a>
        <ul>
            <li><a href="#python-requirments">Python Requirments</a></li>
            <li><a href="#node-requirments">Node Requirments</a></li>
        </ul>
      </li>
        <li><a href="#installation">Installation</a>
            <ul>
                <li><a href="#built-with">Built With</a></li>
                <li><a href="#installation-guide">Installation Guide</a></li>
            </ul>
        </li>
        <li><a href="#architecture">Architecture</a>
            <ul>
                <li><a href="#fact">Fact</a>
                    <ul>
                        <li><a href="#fact-type">Fact Type</a></li>
                        <li><a href="#fact-group">Fact Group</a></li>
                    </ul>
                </li>
                <li><a href="#option">Option</a></li>
                <li><a href="#translations">Translations</a></li>
                <li><a href="#validater">Validater</a></li>
            </ul>
        </li>
  </ol>
</details>

## Introduction

anketa is to become a questionnaire in the form of a workflow.
The most important topic is the [`facts`](#fact), these start as a question and become information.
Each individual `fact` should technically stand alone. With the help of Microsoft Adaptive Cards, questions can also be easily shared and edited via Teams and Outlook.

## Overview

```plantuml
@startmindmap
+ MVP
++ Hierarchy
+++ By Standard
++++ ISO
++++ BSI
++++ TiSAX
++ Track
+++ Maturity
+++ protection requirement
+++ Responsibilities
++++ Prozess
++++ Data
++++ Assets
+++ Roles
++++ Associater Roles with Responsibilities
++++ Dereive Rights

+ Asset
++ Kind
+++ Hardware
+++ VMs
+++ OS
+++ Protocolls
+++ Applications
++++ Databases
+++ Mobile Devices
+++ Access Methods
+++ Processes
++ Properties
+++ ID
+++ protection requirement
+++ Associations and Relations
+++ Location
+++ Device Specific

+ Document Management
++ Documents itself are manged outside of anketa
++ anketa tracks links
+++ Keep track of versions
+++ Keep track of validity
++++ Trigger if document needs re-evaluation

+ Risk management
++ Risk Properties
+++ ID
+++ Description
+++ Responsible
+++ Affected Roles
+++ Probability (0-5)
+++ Impact (0-5)
+++ Risk Class
+++ Mitigation Method
++++ take measures
+++++ Tickets
+++++ Teams
++++ avoid
++++ accept risk
++++ transfer risk


@endmindmap
```

## Prerequirments

[![Python](https://img.shields.io/badge/Python-FFD43B?style=for-the-badge&logo=python&logoColor=blue)](https://www.python.org/)
[![NodeJS](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/en)

First we update our OS

```
sudo apt update && sudo apt -y upgrade
```

### Python Requirments

Python3 should already be installed on the system, to check this we type `python3 -V`.

Now we can install pip via:

```
sudo apt install -y python3-pip
```

For anketa specific we need the following package:

```
pip install openpyxl
```

### Node Requirments

First we need to install node

```
sudo apt install nodejs
```

Now we can install the package manager

```
sudo apt install npm
```

The last thing we can do is install the Node Version Manager

```
$ sudo apt install curl
$ curl https://raw.githubusercontent.com/creationix/nvm/master/install.sh | bash
```

## Installation

### Built With

[![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)](https://js.org/)
[![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/-)
[![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)](https://reactjs.org)
[![Jest](https://img.shields.io/badge/-jest-%23C21325?style=for-the-badge&logo=jest&logoColor=white)](https://jestjs.io/)
[![ESLint](https://img.shields.io/badge/ESLint-4B3263?style=for-the-badge&logo=eslint&logoColor=white)](https://eslint.org/)
[![Babel](https://img.shields.io/badge/Babel-F9DC3e?style=for-the-badge&logo=babel&logoColor=black)](https://babeljs.io/)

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

## Architecture

### Fact

> [Parent]

Each `Fact` <strong>must</strong> have the following values:

- ID
- Title
- Description
- Default Value
- Value
- Type

Each Fact <strong>can</strong> have the following values:

- Helptext

#### Fact Type

there are different types of `facts` these are:

- boolean
- date
- number
  - int
  - float
- range
  > consists of two values the smallest and the largest
- list
  - single choice
  - multiple choice
- ranking
- text

#### Fact Group

Each `Fact` Group <strong>must</strong> have the following values:

- ID
- Title
- Description
- Questions
  > ID list
- sub-groups
  > id list
- Parent

Each Fact Group <strong>can</strong> have the following values:

- Helptext

## Option

Each Option <strong>must</strong> have the following values:

- Key
- Title
- Description

Each Option <strong>can</strong> have the following values:

- Helptext

## Translations

There should be the possibility to switch between different languages. There is also a default language if the desired language does not exist.

## validater

`O`bject `t`o `b`e `d`efine (Otbd)
