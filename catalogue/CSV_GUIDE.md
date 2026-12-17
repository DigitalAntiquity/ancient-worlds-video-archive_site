# Video collection CSV

Edit `videos.csv` in Excel and save it as **CSV UTF-8 (delimited by semicolons)**. The file currently includes four videos already approved for the collection; add new videos as new rows and keep the header row. Every row in this file is public on the website after it is uploaded.

## Fields

- `youtube_video_id`: the 11-character YouTube ID. Required; the website can also derive it from `youtube_url`.
- `youtube_url`: full YouTube link.
- `catalogue_title`: title shown in both languages when no Spanish title is supplied.
- `catalogue_title_es`: optional Spanish title.
- `original_youtube_title`: original title from YouTube.
- `description` / `description_es`: optional descriptions in English and Spanish.
- `channel_name`, `channel_id`, `thumbnail_url`: channel and image details.
- `category_en` / `category_es`: category labels in both languages.
- `language`: spoken language code, for example `en`, `es`, or `fr`; it becomes a filter option.
- `event_en` / `event_es`: bilingual event name, when relevant.
- `youtube_upload_timestamp`: YouTube upload date/time in ISO 8601 format, for example `2025-06-06T09:19:56Z`.
- `catalogue_added_at`: date added to the archive, preferably `YYYY-MM-DD`.
- `tags_en`, `tags_es`, `keywords_en`, `keywords_es`: optional terms; separate several with `|`.
- `featured`: `TRUE` or `FALSE`.

Do not remove or rename the header columns. Excel may quote fields containing semicolons or line breaks; that is expected. Save and close Excel before running `upload_catalogue.bat`. The BAT validates the rows, commits only this CSV and pushes it to the `main` branch. Git must be configured in this clone with a GitHub noreply address.
