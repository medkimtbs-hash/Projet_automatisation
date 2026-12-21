pipeline {
    agent any

    tools {
        nodejs 'NodeJS'
    }

    stages {
        stage('Installation') {
            steps {
                bat 'npm ci'
            }
        }

        stage('Tests Cypress') {
            steps {
                bat 'npx cypress run'
            }
        }
    }
}