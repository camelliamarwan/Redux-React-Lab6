import  { useState } from 'react';
import { Box, TextField, Button, Typography, Stack, Card, CardContent, FormControl, FormLabel, FormControlLabel, Checkbox, Radio, RadioGroup, MenuItem } from "@mui/material";
import "./Login.css";

const Login = () => {
  const [name, setName] = useState("")
  const [age, setAge] = useState("")
  const [email, setEmail] = useState("")
  const [gender, setGender] = useState("")
  const [genres, setGenres] = useState([])
  const [language, setLanguage] = useState("")

  const handleGenreChange = (event) => {
    const idx = genres.indexOf(event.target.value)
    if(idx === -1)
      setGenres([...genres, event.target.value])
    else
      setGenres(genres.filter((genre) => genre !== event.target.value))
  }

  return (
    <main className="home page-enter">
    <Box sx={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "100vh",
      backgroundColor: "#f8f6ff", 
      padding: "0 16px",}}>

      <Card className="login-card" sx={{
        width: "440px",
        borderRadius: "14px",  
        backgroundColor: "#ffffff",
        border: "3px solid #ab93d7",}}>

        <CardContent>
          <Stack spacing={2.5} sx={{ padding: 3 }}>

            <Typography variant="h5" sx={{
              textAlign: "center",
              fontWeight: 700,
              color: "#6d28d9",}}>
              Create Account
            </Typography>

            <TextField label="Full Name" value={name} onChange={(e) => setName(e.target.value)} fullWidth />
            <TextField label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} fullWidth />
            <TextField label="Age" type="number" value={age} onChange={(e) => setAge(e.target.value)} fullWidth />

            <FormControl>
              <FormLabel sx={{
                color: "#64748b",
                fontSize: "11.5px",
                fontWeight: 600,}}>
                Gender
              </FormLabel>
              <RadioGroup row value={gender} onChange={(e) => setGender(e.target.value)}>
                <FormControlLabel
                  className="gender-item"
                  value="male"
                  control={<Radio sx={{ color: "#a78bfa" }} />}
                  label={<Typography sx={{ color: "#2e1f5e", fontWeight: 300 }}>Male</Typography>}
                />
                <FormControlLabel
                  className="gender-item"
                  value="female"
                  control={<Radio sx={{ color: "#a78bfa" }} />}
                  label={<Typography sx={{ color: "#2e1f5e", fontWeight: 300 }}>Female</Typography>}
                />
              </RadioGroup>
            </FormControl>

  
            <FormControl>
              <FormLabel sx={{
                color: "#64748b",
                fontSize: "11.5px",
                fontWeight: 600,
                marginBottom: "8px",
              }}>
                Favourite Genres
              </FormLabel>
              <Box sx={{ display: "flex", flexWrap: "wrap" }}>
                {["Action", "Horror", "Comedy", "Drama", "Sci-Fi", "Romance"].map((genre) => (
                  <FormControlLabel
                    key={genre}
                    onChange={handleGenreChange}
                    control={<Checkbox sx={{ color: "#a78bfa" }} />}
                    label={<Typography sx={{ color: "#2e1f5e", fontWeight: 300, fontSize: "14px" }}>{genre}</Typography>}
                    value={genre}
                    className="genre-item"
                  />
                ))}
              </Box>
            </FormControl>

            
            <TextField
              select
              label="Preferred Language"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              fullWidth>
              <MenuItem value="arabic">Arabic</MenuItem>
              <MenuItem value="french">French</MenuItem>
              <MenuItem value="english">English</MenuItem>
              <MenuItem value="spanish">Spanish</MenuItem>
            </TextField>
  
            <Button variant="contained" type="submit" fullWidth sx={{
              py: 1.5,
              borderRadius: "8px",
              fontWeight: 600,
              fontSize: "14px",
              background: "linear-gradient(135deg, #6d28d9 0%, #db2777 100%)",
              color: "white",
              boxShadow: "0 4px 16px rgba(109, 40, 217, 0.3)",
            }}>
              Create Account
            </Button>

          </Stack>
        </CardContent>
      </Card>
    </Box>
    </main>
  );
}

export default Login;