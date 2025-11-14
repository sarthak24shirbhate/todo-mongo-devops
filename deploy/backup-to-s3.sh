#!/bin/bash
set -e
TIMESTAMP=$(date -u +"%Y%m%dT%H%M%SZ")
OUTFILE="/tmp/mongo-backup-$TIMESTAMP.gz"

# If Mongo runs in Docker:
docker exec mongo sh -c "mongodump --archive --gzip" > $OUTFILE

# Upload to S3
aws s3 cp $OUTFILE s3://todo-mongo-backups-sarthak24/mongo-backup-$TIMESTAMP.gz

# Optionally remove local file
rm -f $OUTFILE
