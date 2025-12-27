const express = require('express');
const path = require('path');
const app = express();
const fs = require('fs');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');

app.get("/", function (req, res) {
    fs.readdir(`./files`, function (err, files) {
        res.render("index", { files: files });
    })

});

app.post('/create', function (req, res) {

    const fileName = req.body.title.split(' ').join('') + ".txt";
    const content = req.body.task;

    fs.writeFile(`./files/${fileName}`, content, function (err) {
        if (err) {
            console.log(err);
        }
        res.redirect('/');
    });

});

app.get('/file/:filename', function (req, res) {

    const filePath = `./files/${req.params.filename}`;

    fs.readFile(filePath, 'utf-8', function (err, filedata) {

        if (err) {
            return res.send("File not found ❌");
        }

        // file ka content browser ko bhejo
        res.render("show", { filename: req.params.filename, content: filedata });
    });
});

app.get('/edit/:filename', function (req, res) {

    const filePath = `./files/${req.params.filename}`;

    fs.readFile(filePath, 'utf-8', function (err, filedata) {
        if (err) {
            return res.send("File not found ❌");
        }

        res.render("edit", {
            filename: req.params.filename,
            content: filedata
        });
    });
});



app.post('/edit/:filename', function (req, res) {

    const oldPath = `./files/${req.params.filename}`;
    const newFileName = req.body.newTitle.split(' ').join('') + ".txt";
    const newPath = `./files/${newFileName}`;
    const updatedContent = req.body.content;

    // Rename file (task name change)
    fs.rename(oldPath, newPath, function (err) {
        if (err) {
            return res.send("Error renaming file ❌");
        }

        // Update description
        fs.writeFile(newPath, updatedContent, function (err) {
            if (err) {
                return res.send("Error updating content ❌");
            }
            res.redirect('/');
        });
    });
});


app.post('/delete/:filename', function (req, res) {
    const filePath = `./files/${req.params.filename}`;

    fs.unlink(filePath, function (err) {
        if (err) {
            return res.send("File not found ❌");
        }
        res.redirect('/');
    });
});



app.listen(3000, function () {
    console.log("Server is running on port 3000");
});

