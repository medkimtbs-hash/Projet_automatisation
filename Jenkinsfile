pipeline {
    agent any

    tools {
        nodejs 'NodeJS'
    }

    stages {

        stage('Verify Environment') {
            steps {
                echo 'Verifying Environment'
                bat 'node -v'
                bat 'npm -v'
                bat 'git --version'
            }
        }

        stage('Checkout Code') {
            steps {
                echo 'Checking out my Cypress project'
                git branch: 'main',
                    credentialsId: 'github-jenkins',
                    url: 'https://github.com/medkimtbs-hash/Projet_automatisation.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing Dependencies'
                bat 'npm ci'
            }
        }

        stage('Run Cypress Tests') {
            steps {
                echo 'Running Cypress Tests'
                bat 'npx cypress run'
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts: 'cypress/reports/**',
                             allowEmptyArchive: true
        }
    }
}

